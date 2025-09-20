import jwt, { SignOptions } from "jsonwebtoken";
import { verify } from "jsonwebtoken";
const SECRET = process.env.JWT_SECRET || "your_secret_key";

interface JwtPayloadWithUserId {
  userId: number;
  iat?: number;
  exp?: number;
}

export function signJwt(
  payload: object,
  options: SignOptions = { expiresIn: "1d" }
) {
  return jwt.sign(payload, SECRET as jwt.Secret, options);
}

export function verifyJwt(token: string): JwtPayloadWithUserId | null {
  try {
    const payload = verify(token, process.env.JWT_SECRET!) as JwtPayloadWithUserId | string;

    if (typeof payload === "string") {
      return null;
    }

    return payload;
  } catch (err) {
    return null;
  }
}