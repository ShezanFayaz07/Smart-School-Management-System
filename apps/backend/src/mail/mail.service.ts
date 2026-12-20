import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createTransport, Transporter } from 'nodemailer';

@Injectable()
export class MailService {
  private readonly transporter: Transporter;
  private readonly from: string;

  constructor(private readonly config: ConfigService) {
    this.transporter = createTransport({
      host: this.config.get<string>('MAIL_HOST'),
      port: Number(this.config.get<string>('MAIL_PORT') ?? 587),
      secure: false,
      // Only send credentials when configured (empty credentials make nodemailer fail with EAUTH).
      auth: this.config.get<string>('MAIL_USER')
        ? {
            user: this.config.get<string>('MAIL_USER'),
            pass: this.config.get<string>('MAIL_PASS') ?? '',
          }
        : undefined,
    });
    this.from = this.config.get<string>('MAIL_FROM') ?? 'no-reply@school-system.local';
  }

  async sendPasswordReset(to: string, token: string): Promise<void> {
    const frontendUrl = this.config.get<string>('FRONTEND_URL') ?? 'http://localhost:3000';
    const link = `${frontendUrl}/reset?token=${encodeURIComponent(token)}`;

    await this.transporter.sendMail({
      from: this.from,
      to,
      subject: 'Reset your password',
      text: `Use this link to reset your password: ${link}`,
      html: `<p>Use this link to reset your password:</p><p><a href="${link}">Reset password</a></p>`,
    });
  }
}
