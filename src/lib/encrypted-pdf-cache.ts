"use client";

const DB_NAME = "dh_secure_vault_v1";
const STORE_NAME = "encrypted_blobs";
const DB_VERSION = 1;

type VaultRecord = {
  key: string;
  iv: Uint8Array;
  ciphertext: ArrayBuffer;
  savedAt: number;
};

function openVault(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "key" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB open failed"));
  });
}

async function deriveVaultKey(seed: string): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    "raw",
    enc.encode(`dh-vault::${seed}::${window.location.origin}`),
    { name: "PBKDF2" },
    false,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: enc.encode("diploma-hunters-aes256-gcm-v1"),
      iterations: 60_000,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false, // non-extractable CryptoKey
    ["encrypt", "decrypt"]
  );
}

export async function readEncryptedPdf(
  cacheKey: string,
  userSeed: string
): Promise<Uint8Array | null> {
  try {
    if (typeof window === "undefined" || !window.crypto?.subtle) return null;
    const db = await openVault();
    const record = await new Promise<VaultRecord | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(cacheKey);
      req.onsuccess = () => resolve(req.result as VaultRecord | undefined);
      req.onerror = () => reject(req.error);
    });
    db.close();

    if (!record || !record.iv || !record.ciphertext) return null;

    const cryptoKey = await deriveVaultKey(userSeed);
    const iv = new Uint8Array(record.iv);
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      cryptoKey,
      record.ciphertext
    );
    return new Uint8Array(plain);
  } catch {
    return null;
  }
}

export async function saveEncryptedPdf(
  cacheKey: string,
  userSeed: string,
  pdfBytes: ArrayBuffer
): Promise<void> {
  try {
    if (typeof window === "undefined" || !window.crypto?.subtle) return;
    const cryptoKey = await deriveVaultKey(userSeed);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      cryptoKey,
      pdfBytes
    );

    const db = await openVault();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const record: VaultRecord = {
        key: cacheKey,
        iv,
        ciphertext,
        savedAt: Date.now(),
      };
      store.put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // non-fatal if storage quota exceeded or private browsing
  }
}

export async function clearEncryptedPdfCache(): Promise<void> {
  try {
    if (typeof indexedDB === "undefined") return;
    await new Promise<void>((resolve) => {
      const req = indexedDB.deleteDatabase(DB_NAME);
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
      req.onblocked = () => resolve();
    });
  } catch {
    // ignore
  }
}
