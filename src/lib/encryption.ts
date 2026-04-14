import CryptoJS from "crypto-js";

const SECRET = process.env.AES_SECRET as string;

// Encrypts plain text using AES and returns a cipher string.
export function encrypt(data: string) {
  return CryptoJS.AES.encrypt(data, SECRET).toString();
}

// Decrypts an AES cipher string back into plain text.
export function decrypt(ciphertext: string) {
  const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET);
  return bytes.toString(CryptoJS.enc.Utf8);
}
