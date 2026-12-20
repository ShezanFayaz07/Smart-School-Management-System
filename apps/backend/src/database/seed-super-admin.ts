import * as bcrypt from 'bcryptjs';
import * as dotenv from 'dotenv';
import { IsNull } from 'typeorm';
import { AppDataSource } from './data-source';
import { Role, RoleName } from './entities/role.entity';
import { User, UserStatus } from './entities/user.entity';
import { UserRole } from './entities/user-role.entity';

dotenv.config();

const BCRYPT_ROUNDS = 10;

async function seedSuperAdmin(): Promise<void> {
  const email = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SUPER_ADMIN_PASSWORD;
  const fullName = process.env.SUPER_ADMIN_NAME ?? 'Super Admin';

  if (!email || !password) {
    throw new Error('Set SUPER_ADMIN_EMAIL and SUPER_ADMIN_PASSWORD in .env first');
  }

  await AppDataSource.initialize();

  try {
    const roles = AppDataSource.getRepository(Role);
    let role = await roles.findOne({
      where: { name: RoleName.SUPER_ADMIN, schoolId: IsNull() },
    });

    if (!role) {
      role = await roles.save(
        roles.create({ name: RoleName.SUPER_ADMIN, schoolId: null }),
      );
    }

    const users = AppDataSource.getRepository(User);
    const userRoles = AppDataSource.getRepository(UserRole);
    const existing = await users.findOne({
      where: { email },
      relations: { roles: true },
    });

    if (existing) {
      if (!existing.roles.some((userRole) => userRole.roleId === role.id)) {
        await userRoles.save(
          userRoles.create({ userId: existing.id, roleId: role.id }),
        );
      }
      console.log(`Super admin already exists: ${email}`);
      return;
    }

    const user = await users.save(
      users.create({
        email,
        fullName,
        passwordHash: await bcrypt.hash(password, BCRYPT_ROUNDS),
        status: UserStatus.ACTIVE,
        mustChangePassword: true,
        schoolId: null,
      }),
    );
    await userRoles.save(userRoles.create({ userId: user.id, roleId: role.id }));

    console.log(`Created super admin: ${email}`);
  } finally {
    await AppDataSource.destroy();
  }
}

seedSuperAdmin().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
