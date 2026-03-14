import CryptoJS from "crypto-js";

const SECRET = process.env.AES_SECRET as string;

export function encrypt(data: string) {
  return CryptoJS.AES.encrypt(data, SECRET).toString();
}

export function decrypt(ciphertext: string) {
  const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET);
  return bytes.toString(CryptoJS.enc.Utf8);
}
