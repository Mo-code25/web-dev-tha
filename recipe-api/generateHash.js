import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
const scryptAsync = promisify(scrypt);
const salt = randomBytes(16).toString("hex");
const derivedKey = await scryptAsync("admin123", salt, 64);
const passwordHash = `${salt}:${derivedKey.toString("hex")}`;
console.log(passwordHash);
