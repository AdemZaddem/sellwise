// src/auth/jwt.util.ts
import * as jwt from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';

const client = jwksClient({
  jwksUri: `${process.env.SUPABASE_URL}/auth/v1/.well-known/jwks.json`,
  cache: true,
  cacheMaxAge: 10 * 60 * 1000,
});

function getKey(header: jwt.JwtHeader, callback: jwt.SigningKeyCallback) {
  client.getSigningKey(header.kid, (err, key) => {
    if (err) {
      callback(err);
      return;
    }
    callback(null, key?.getPublicKey());
  });
}

export function verifySupabaseToken(
  token: string,
): Promise<{ sub: string; email: string; role: string }> {
  return new Promise((resolve, reject) => {
    jwt.verify(token, getKey, { algorithms: ['ES256', 'RS256'] }, (err, decoded) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(decoded as { sub: string; email: string; role: string });
    });
  });
}