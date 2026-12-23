import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { createHash, randomBytes } from 'crypto';
import { Repository } from 'typeorm';
import { PasswordResetToken } from '../database/entities/password-reset-token.entity';
import { RefreshToken } from '../database/entities/refresh-token.entity';
import { School, SchoolStatus } from '../database/entities/school.entity';
import { User, UserStatus } from '../database/entities/user.entity';
import { MailService } from '../mail/mail.service';
import { AuthResponseDto, MessageDto, UserDto } from './dto/auth-response.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshDto } from './dto/refresh.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';

const BCRYPT_ROUNDS = 10;

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
    @InjectRepository(PasswordResetToken)
    private readonly resetTokens: Repository<PasswordResetToken>,
    @InjectRepository(RefreshToken)
    private readonly refreshTokens: Repository<RefreshToken>,
    @InjectRepository(School)
    private readonly schools: Repository<School>,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly mail: MailService,
  ) {}

  async login(dto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.findUserByEmail(dto.email);

    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid email or password');
    }
    if (user.status !== UserStatus.ACTIVE) {
      throw new ForbiddenException('Account is inactive');
    }
    await this.assertSchoolActive(user.schoolId);

    user.lastLoginAt = new Date();
    await this.users.save(user);

    return this.buildAuthResponse(user);
  }

  async refresh(dto: RefreshDto): Promise<AuthResponseDto> {
    let userId: string;

    try {
      const payload = await this.jwt.verifyAsync<{ sub: string }>(dto.refreshToken, {
        secret: this.config.get<string>('JWT_REFRESH_SECRET'),
      });
      userId = payload.sub;
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    const record = await this.refreshTokens.findOne({
      where: { tokenHash: this.hashToken(dto.refreshToken) },
    });

    if (!record || record.revokedAt || record.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    record.revokedAt = new Date();
    await this.refreshTokens.save(record);

    const user = await this.users.findOne({
      where: { id: userId },
      relations: { roles: { role: true } },
    });

    if (!user || user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
    await this.assertSchoolActive(user.schoolId);

    return this.buildAuthResponse(user);
  }

  async forgotPassword(dto: ForgotPasswordDto): Promise<MessageDto> {
    const user = await this.users.findOne({
      where: { email: dto.email.trim().toLowerCase() },
    });

    if (user) {
      const token = randomBytes(32).toString('hex');
      const ttlMinutes = Number(this.config.get<string>('PASSWORD_RESET_TTL_MINUTES') ?? 30);
      const record = this.resetTokens.create({
        userId: user.id,
        tokenHash: this.hashToken(token),
        expiresAt: new Date(Date.now() + ttlMinutes * 60 * 1000),
      });

      await this.resetTokens.save(record);

      try {
        await this.mail.sendPasswordReset(user.email, token);
      } catch (error: unknown) {
        this.logger.error(
          `Failed to send password reset email to ${user.email}`,
          error instanceof Error ? error.stack : String(error),
        );
      }
    }

    return { message: 'If the account exists, a password reset link has been sent.' };
  }

  async resetPassword(dto: ResetPasswordDto): Promise<MessageDto> {
    const record = await this.resetTokens.findOne({
      where: { tokenHash: this.hashToken(dto.token) },
    });

    if (!record || record.usedAt || record.expiresAt < new Date()) {
      throw new BadRequestException('Invalid or expired reset token');
    }

    const user = await this.users.findOne({ where: { id: record.userId } });
    if (!user) {
      throw new BadRequestException('Invalid or expired reset token');
    }

    user.passwordHash = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);
    user.mustChangePassword = false;
    await this.users.save(user);

    record.usedAt = new Date();
    await this.resetTokens.save(record);

    await this.revokeAllRefreshTokens(user.id);

    return { message: 'Password has been reset.' };
  }

  async changePassword(userId: string, dto: ChangePasswordDto): Promise<MessageDto> {
    const user = await this.users.findOne({ where: { id: userId } });

    if (!user || !(await bcrypt.compare(dto.currentPassword, user.passwordHash))) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    user.passwordHash = await bcrypt.hash(dto.newPassword, BCRYPT_ROUNDS);
    user.mustChangePassword = false;
    await this.users.save(user);

    await this.revokeAllRefreshTokens(userId);

    return { message: 'Password has been changed.' };
  }

  async logout(userId: string): Promise<MessageDto> {
    await this.revokeAllRefreshTokens(userId);
    return { message: 'Logged out.' };
  }

  async getMe(userId: string): Promise<UserDto> {
    const user = await this.users.findOne({
      where: { id: userId },
      relations: { roles: { role: true } },
    });

    if (!user) {
      throw new UnauthorizedException();
    }

    return this.toUserDto(user);
  }

  private async assertSchoolActive(schoolId: string | null): Promise<void> {
    if (!schoolId) {
      return;
    }
    const school = await this.schools.findOne({ where: { id: schoolId } });
    if (!school || school.status !== SchoolStatus.ACTIVE) {
      throw new ForbiddenException('School is inactive');
    }
  }

  private findUserByEmail(email: string): Promise<User | null> {
    return this.users.findOne({
      where: { email: email.trim().toLowerCase() },
      relations: { roles: { role: true } },
    });
  }

  private async buildAuthResponse(user: User): Promise<AuthResponseDto> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      roles: user.roles.map((userRole) => userRole.role.name),
      schoolId: user.schoolId,
    };

    const expiresIn = Number(this.config.get<string>('JWT_ACCESS_TTL') ?? 900);
    const accessToken = await this.jwt.signAsync(payload, {
      secret: this.config.get<string>('JWT_ACCESS_SECRET'),
      expiresIn,
    });

    const refreshTtl = Number(this.config.get<string>('JWT_REFRESH_TTL') ?? 604800);
    const refreshToken = await this.jwt.signAsync(
      { sub: user.id },
      {
        secret: this.config.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: refreshTtl,
      },
    );

    await this.refreshTokens.save(
      this.refreshTokens.create({
        userId: user.id,
        tokenHash: this.hashToken(refreshToken),
        expiresAt: new Date(Date.now() + refreshTtl * 1000),
      }),
    );

    return { accessToken, refreshToken, expiresIn, user: this.toUserDto(user) };
  }

  private async revokeAllRefreshTokens(userId: string): Promise<void> {
    await this.refreshTokens
      .createQueryBuilder()
      .update(RefreshToken)
      .set({ revokedAt: new Date() })
      .where('user_id = :userId AND revoked_at IS NULL', { userId })
      .execute();
  }

  private toUserDto(user: User): UserDto {
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      roles: user.roles.map((userRole) => userRole.role.name),
      schoolId: user.schoolId,
      mustChangePassword: user.mustChangePassword,
    };
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }
}
