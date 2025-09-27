import jwt, { SignOptions } from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const SECRET = process.env.JWT_SECRET || "changeme";
const EXPIRES_IN = (process.env.JWT_EXPIRES_IN || "3600s");

export function sign(payload: object) {
  const options: SignOptions = { expiresIn: EXPIRES_IN as any };
  return jwt.sign(payload, SECRET, options);
}

export function verify(token: string) {
  return jwt.verify(token, SECRET) as any;
}
