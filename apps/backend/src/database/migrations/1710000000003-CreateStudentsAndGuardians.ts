import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateStudentsAndGuardians1710000000003 implements MigrationInterface {
  name = 'CreateStudentsAndGuardians1710000000003';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE students (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
        admission_number VARCHAR(50) NOT NULL,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        dob DATE NOT NULL,
        gender VARCHAR(10) CHECK (gender IN ('male', 'female', 'other')),
        blood_group VARCHAR(5),
        aadhaar VARCHAR(255),
        district VARCHAR(100),
        email VARCHAR(200),
        phone VARCHAR(30),
        address TEXT,
        roll_number VARCHAR(30),
        board_registration_number VARCHAR(50),
        status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'transferred', 'graduated')),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await queryRunner.query('CREATE UNIQUE INDEX uq_students_school_admission ON students (school_id, admission_number)');
    await queryRunner.query('CREATE INDEX idx_students_school_id ON students (school_id)');
    await queryRunner.query('CREATE INDEX idx_students_status ON students (status)');

    await queryRunner.query(`
      CREATE TABLE guardians (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
        user_id UUID REFERENCES users(id) ON DELETE SET NULL,
        full_name VARCHAR(200) NOT NULL,
        relation VARCHAR(50) NOT NULL,
        phone VARCHAR(30),
        email VARCHAR(200),
        address TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await queryRunner.query('CREATE INDEX idx_guardians_school_id ON guardians (school_id)');
    await queryRunner.query('CREATE INDEX idx_guardians_user_id ON guardians (user_id)');
    await queryRunner.query('CREATE UNIQUE INDEX uq_guardians_school_user ON guardians (school_id, user_id) WHERE user_id IS NOT NULL');

    await queryRunner.query(`
      CREATE TABLE student_guardians (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
        student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
        guardian_id UUID NOT NULL REFERENCES guardians(id) ON DELETE CASCADE,
        is_primary BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await queryRunner.query('CREATE UNIQUE INDEX uq_student_guardians ON student_guardians (student_id, guardian_id)');
    await queryRunner.query('CREATE INDEX idx_student_guardians_guardian_id ON student_guardians (guardian_id)');

    await queryRunner.query(`
      CREATE TABLE student_status_history (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
        student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
        from_status VARCHAR(20),
        to_status VARCHAR(20) NOT NULL,
        reason TEXT,
        changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await queryRunner.query('CREATE INDEX idx_student_status_history_student_id ON student_status_history (student_id)');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE IF EXISTS student_status_history');
    await queryRunner.query('DROP TABLE IF EXISTS student_guardians');
    await queryRunner.query('DROP TABLE IF EXISTS guardians');
    await queryRunner.query('DROP TABLE IF EXISTS students');
  }
}
