import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createCipheriv, createDecipheriv, randomBytes } from 'crypto';

@Injectable()
export class AadhaarService {
  private readonly key: Buffer;

  constructor(config: ConfigService) {
    const hex = config.get<string>('AADHAAR_ENCRYPTION_KEY');
    if (!hex || !/^[0-9a-f]{64}$/i.test(hex)) {
      throw new Error('AADHAAR_ENCRYPTION_KEY must be a 64-character hex string');
    }
    this.key = Buffer.from(hex, 'hex');
  }

  encrypt(value: string): string {
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', this.key, iv);
    const encrypted = Buffer.concat([cipher.update(value, 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();

    return [iv, tag, encrypted].map((part) => part.toString('base64')).join(':');
  }

  mask(encrypted: string | null): string | null {
    if (!encrypted) {
      return null;
    }

    const [iv, tag, encryptedPart] = encrypted
      .split(':')
      .map((part) => Buffer.from(part, 'base64'));
    const decipher = createDecipheriv('aes-256-gcm', this.key, iv);
    decipher.setAuthTag(tag);
    const plain = Buffer.concat([
      decipher.update(encryptedPart),
      decipher.final(),
    ]).toString('utf8');

    return `${'X'.repeat(Math.max(0, plain.length - 4))}${plain.slice(-4)}`;
  }
}
