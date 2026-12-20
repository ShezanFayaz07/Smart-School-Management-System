import { MigrationInterface, QueryRunner } from 'typeorm';

export class LowercaseEmails1710000000002 implements MigrationInterface {
  name = 'LowercaseEmails1710000000002';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'UPDATE users SET email = LOWER(email) WHERE email <> LOWER(email)',
    );
  }

  // Irreversible: the original casing is not stored anywhere.
  public async down(): Promise<void> {
    return;
  }
}
