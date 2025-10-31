import jwt, { SignOptions } from 'jsonwebtoken';
import { config } from '../config/env';

interface TokenPayload {
  userId: string;
  email: string;
  username: string;
  roleId: number;
  roleCode: string;
}

/**
 * Generar access token JWT
 */
export const generateAccessToken = (payload: TokenPayload): string => {
  const options: SignOptions = {
    expiresIn: config.jwt.expiresIn as `${number}ms` | `${number}s` | `${number}m` | `${number}h` | `${number}d`,
  };
  return jwt.sign(payload, config.jwt.secret, options);
};

/**
 * Generar refresh token JWT
 */
export const generateRefreshToken = (payload: TokenPayload): string => {
  const options: SignOptions = {
    expiresIn: config.jwt.refreshExpiresIn as `${number}ms` | `${number}s` | `${number}m` | `${number}h` | `${number}d`,
  };
  return jwt.sign(payload, config.jwt.refreshSecret, options);
};

/**
 * Verificar refresh token
 */
export const verifyRefreshToken = (token: string): TokenPayload => {
  return jwt.verify(token, config.jwt.refreshSecret) as TokenPayload;
};
