-- =====================================================================
-- Smart School Management System - Database schema v2
-- PostgreSQL 15+  |  Team 1 (Backend)  |  Draft for team review
--
-- Built from the "Database Schema Instructions" sheet:
--   * all 54 tables from the sheet, in the sheet's "Order of Work"
--   * 4 extra tables kept from our earlier MVP design (section 9)
--
-- General rules from the sheet, and how they are applied
--   1. Every table has id, created_at and updated_at.
--   2. Every table that belongs to a school has school_id. The only tables
--      without it are global: schools, roles, permissions,
--      password_reset_tokens, refresh_tokens.
--   3. Foreign keys everywhere; school_id is indexed (section 10) together
--      with the columns used most in searches (class, student, date).
--   4. Fixed status values are TEXT + CHECK (easy to change in a migration).
--   5. Aadhaar: stored encrypted (bytea, encrypted by the app with a key that
--      is NOT in the database) plus the last 4 digits; the API returns it masked.
--   6. payments, receipts (and audit_logs) are insert-only: a trigger rejects
--      UPDATE and DELETE.
--   7. Files are never stored in the database: only path, name and type.
--   8. Every change after the first release must go through a migration.
--
-- Deviations and additions are marked with "ADDED" or "CHANGED" comments.
-- Keep multi-school consistency (child.school_id = parent.school_id) in the
-- application code; the database does not check it.
-- =====================================================================

-- =====================================================================
-- PHASE 1 - Schools, users, roles and permissions
-- =====================================================================
CREATE TABLE schools (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code           text        NOT NULL UNIQUE,
    name           text        NOT NULL,
    status         text        NOT NULL DEFAULT 'active'
                   CHECK (status IN ('pending','active','suspended')),
    contact_email  text,
    contact_phone  text,
    address        text,
    logo_path      text,
    timezone       text        NOT NULL DEFAULT 'Asia/Kolkata',
    created_at     timestamptz NOT NULL DEFAULT now(),
    updated_at     timestamptz NOT NULL DEFAULT now()
);

-- school_id is the user's home school; NULL for Super Admin accounts.
-- Which role a user has in which school is decided by user_roles.
CREATE TABLE users (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id      uuid        REFERENCES schools(id),
    name           text        NOT NULL,
    email          text,
    phone          text,
    password_hash  text        NOT NULL,
    photo_path     text,
    language       text        NOT NULL DEFAULT 'en',
    status         text        NOT NULL DEFAULT 'active'
                   CHECK (status IN ('active','inactive','suspended')),
    last_login_at  timestamptz,
    created_at     timestamptz NOT NULL DEFAULT now(),
    updated_at     timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT users_contact_required CHECK (email IS NOT NULL OR phone IS NOT NULL)
);
-- CHANGED: email/phone are unique across the whole platform (not per school),
-- because /login has no school selector. A parent with children in two
-- schools is one user with two user_roles rows.
CREATE UNIQUE INDEX users_email_uq ON users (lower(email)) WHERE email IS NOT NULL;
CREATE UNIQUE INDEX users_phone_uq ON users (phone)        WHERE phone IS NOT NULL;

CREATE TABLE roles (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name        text        NOT NULL UNIQUE,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);
-- The 7 roles from the architecture document. ADDED: Gate Staff (only needed if QR gate entry is kept).
INSERT INTO roles (name) VALUES ('Super Admin'), ('School Admin'), ('Principal'), ('HOD'),
                                ('Teacher'), ('Parent'), ('Student'), ('Gate Staff');

CREATE TABLE permissions (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    role_id     uuid        NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    permission  text        NOT NULL,          -- e.g. 'attendance.mark', 'fees.collect'
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (role_id, permission)
);

CREATE TABLE user_roles (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     uuid        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id     uuid        NOT NULL REFERENCES roles(id),
    school_id   uuid        REFERENCES schools(id),   -- NULL for Super Admin
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE NULLS NOT DISTINCT (user_id, role_id, school_id)
);
CREATE INDEX user_roles_school_role_idx ON user_roles (school_id, role_id);

CREATE TABLE password_reset_tokens (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     uuid        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash  text        NOT NULL UNIQUE,     -- never store the raw token
    expires_at  timestamptz NOT NULL,
    used_at     timestamptz,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX password_reset_tokens_user_idx ON password_reset_tokens (user_id);

-- ADDED: long-lived JWT refresh tokens (revocable)
CREATE TABLE refresh_tokens (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     uuid        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash  text        NOT NULL UNIQUE,
    expires_at  timestamptz NOT NULL,
    revoked_at  timestamptz,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX refresh_tokens_user_idx ON refresh_tokens (user_id);

-- =====================================================================
-- PHASE 2 - Academic structure
-- =====================================================================
CREATE TABLE academic_sessions (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    name        text        NOT NULL,            -- e.g. '2026-27'
    start_date  date        NOT NULL,
    end_date    date        NOT NULL,
    is_current  boolean     NOT NULL DEFAULT false,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    CHECK (end_date > start_date),
    UNIQUE (school_id, name)
);
CREATE UNIQUE INDEX academic_sessions_one_current_uq ON academic_sessions (school_id) WHERE is_current;

CREATE TABLE classes (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    session_id  uuid        NOT NULL REFERENCES academic_sessions(id),
    name        text        NOT NULL,            -- e.g. 'Class 8'
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (session_id, name)
);

CREATE TABLE sections (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    class_id    uuid        NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    name        text        NOT NULL,            -- e.g. 'A'
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (class_id, name)
);

CREATE TABLE subjects (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    name        text        NOT NULL,
    code        text,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (school_id, name)
);

-- section_id NULL means "all sections of the class"
CREATE TABLE class_subjects (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    class_id    uuid        NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    section_id  uuid        REFERENCES sections(id) ON DELETE CASCADE,
    subject_id  uuid        NOT NULL REFERENCES subjects(id),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE NULLS NOT DISTINCT (class_id, section_id, subject_id)
);

-- =====================================================================
-- PHASE 3 - Students, guardians, staff and enrollments
-- =====================================================================
CREATE TABLE students (
    id                 uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id          uuid        NOT NULL REFERENCES schools(id),
    user_id            uuid        UNIQUE REFERENCES users(id) ON DELETE SET NULL,  -- ADDED: optional student login
    admission_no       text        NOT NULL,
    name               text        NOT NULL,
    dob                date,
    gender             text        CHECK (gender IN ('male','female','other')),
    photo_path         text,
    blood_group        text        CHECK (blood_group IN ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
    address            text,                    -- present address
    permanent_address  text,                    -- ADDED: architecture doc, Student Profile
    district           text,                    -- ADDED
    board_reg_no       text,                    -- ADDED: board registration number
    previous_school    text,                    -- ADDED
    phone              text,
    email              text,
    aadhaar_encrypted  bytea,                    -- encrypted by the app; never plain text
    aadhaar_last4      char(4),                  -- used to show the masked value
    status             text        NOT NULL DEFAULT 'active'
                       CHECK (status IN ('active','transferred','left','graduated')),
    created_at         timestamptz NOT NULL DEFAULT now(),
    updated_at         timestamptz NOT NULL DEFAULT now(),
    UNIQUE (school_id, admission_no),
    CONSTRAINT students_aadhaar_last4_digits CHECK (aadhaar_last4 ~ '^[0-9]{4}$'),
    CONSTRAINT students_aadhaar_pair CHECK ((aadhaar_encrypted IS NULL) = (aadhaar_last4 IS NULL))
);
CREATE INDEX students_school_name_idx ON students (school_id, name);

CREATE TABLE guardians (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    user_id     uuid        UNIQUE REFERENCES users(id) ON DELETE SET NULL,
    name        text        NOT NULL,
    relation    text        NOT NULL DEFAULT 'guardian'
                CHECK (relation IN ('father','mother','guardian','other')),
    phone       text        NOT NULL,
    email       text,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE student_guardians (
    id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id        uuid        NOT NULL REFERENCES schools(id),
    student_id       uuid        NOT NULL REFERENCES students(id)  ON DELETE CASCADE,
    guardian_id      uuid        NOT NULL REFERENCES guardians(id) ON DELETE CASCADE,
    is_primary       boolean     NOT NULL DEFAULT false,
    receives_alerts  boolean     NOT NULL DEFAULT true,   -- ADDED: opt out of alerts per guardian
    created_at       timestamptz NOT NULL DEFAULT now(),
    updated_at       timestamptz NOT NULL DEFAULT now(),
    UNIQUE (student_id, guardian_id)
);
CREATE UNIQUE INDEX student_one_primary_guardian_uq ON student_guardians (student_id) WHERE is_primary;
CREATE INDEX student_guardians_guardian_idx ON student_guardians (guardian_id);

-- One enrollment per student per session; old enrollments are kept.
CREATE TABLE enrollments (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    student_id  uuid        NOT NULL REFERENCES students(id),
    session_id  uuid        NOT NULL REFERENCES academic_sessions(id),
    class_id    uuid        NOT NULL REFERENCES classes(id),
    section_id  uuid        NOT NULL REFERENCES sections(id),
    roll_no     integer,
    status      text        NOT NULL DEFAULT 'active'
                CHECK (status IN ('active','promoted','transferred','withdrawn')),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (student_id, session_id),
    UNIQUE (class_id, section_id, roll_no)
);
CREATE INDEX enrollments_class_section_idx ON enrollments (school_id, class_id, section_id);

CREATE TABLE student_status_history (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id      uuid        NOT NULL REFERENCES schools(id),
    student_id     uuid        NOT NULL REFERENCES students(id),
    type           text        NOT NULL CHECK (type IN ('promotion','transfer','withdrawal','readmission','graduation')),
    from_class_id  uuid        REFERENCES classes(id),   -- CHANGED: sheet says from_class
    to_class_id    uuid        REFERENCES classes(id),   -- CHANGED: sheet says to_class
    date           date        NOT NULL,
    note           text,
    created_by     uuid        REFERENCES users(id),
    created_at     timestamptz NOT NULL DEFAULT now(),
    updated_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX student_status_history_student_idx ON student_status_history (student_id, date DESC);

CREATE TABLE student_documents (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id    uuid        NOT NULL REFERENCES schools(id),
    student_id   uuid        NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    doc_type     text        NOT NULL,           -- e.g. 'birth_certificate', 'transfer_certificate'
    file_path    text        NOT NULL,
    file_name    text        NOT NULL,
    file_type    text        NOT NULL,           -- MIME type, e.g. 'application/pdf'
    uploaded_by  uuid        REFERENCES users(id),
    created_at   timestamptz NOT NULL DEFAULT now(),
    updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX student_documents_student_idx ON student_documents (student_id);

CREATE TABLE staff (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id    uuid        NOT NULL REFERENCES schools(id),
    user_id      uuid        UNIQUE REFERENCES users(id) ON DELETE SET NULL,
    name         text        NOT NULL,
    designation  text,
    phone        text,
    status       text        NOT NULL DEFAULT 'active' CHECK (status IN ('active','on_leave','left')),
    created_at   timestamptz NOT NULL DEFAULT now(),
    updated_at   timestamptz NOT NULL DEFAULT now()
);

-- Which classes / sections / subjects a teacher handles in a session.
-- Teachers may only see the classes listed here (enforced in the API).
CREATE TABLE staff_assignments (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    staff_id    uuid        NOT NULL REFERENCES staff(id) ON DELETE CASCADE,
    session_id  uuid        NOT NULL REFERENCES academic_sessions(id),
    class_id    uuid        NOT NULL REFERENCES classes(id),
    section_id  uuid        REFERENCES sections(id),
    subject_id  uuid        REFERENCES subjects(id),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE NULLS NOT DISTINCT (staff_id, session_id, class_id, section_id, subject_id)
);
CREATE INDEX staff_assignments_class_idx ON staff_assignments (school_id, class_id, section_id);

-- =====================================================================
-- PHASE 4 - Attendance, leave and timetable
-- =====================================================================
CREATE TABLE attendance_records (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id      uuid        NOT NULL REFERENCES schools(id),
    enrollment_id  uuid        NOT NULL REFERENCES enrollments(id),
    date           date        NOT NULL,
    status         text        NOT NULL CHECK (status IN ('present','absent','late','leave')),
    remark         text,
    marked_by      uuid        NOT NULL REFERENCES users(id),
    created_at     timestamptz NOT NULL DEFAULT now(),
    updated_at     timestamptz NOT NULL DEFAULT now(),
    UNIQUE (enrollment_id, date)
);
CREATE INDEX attendance_school_date_idx ON attendance_records (school_id, date);

CREATE TABLE leave_applications (
    id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id        uuid        NOT NULL REFERENCES schools(id),
    applicant_type   text        NOT NULL CHECK (applicant_type IN ('student','staff')),
    student_id       uuid        REFERENCES students(id),
    staff_id         uuid        REFERENCES staff(id),
    from_date        date        NOT NULL,
    to_date          date        NOT NULL,
    reason           text        NOT NULL,
    attachment_path  text,
    attachment_name  text,
    attachment_type  text,
    status           text        NOT NULL DEFAULT 'pending'
                     CHECK (status IN ('pending','approved','rejected','cancelled')),
    applied_by       uuid        REFERENCES users(id),    -- ADDED: parent or teacher who submitted it
    decided_by       uuid        REFERENCES users(id),
    decided_at       timestamptz,
    decision_note    text,
    created_at       timestamptz NOT NULL DEFAULT now(),
    updated_at       timestamptz NOT NULL DEFAULT now(),
    CHECK (to_date >= from_date),
    CHECK ((applicant_type = 'student' AND student_id IS NOT NULL AND staff_id IS NULL)
        OR (applicant_type = 'staff'   AND staff_id   IS NOT NULL AND student_id IS NULL))
);
CREATE INDEX leave_school_status_idx ON leave_applications (school_id, status, from_date);
CREATE INDEX leave_student_idx ON leave_applications (student_id) WHERE student_id IS NOT NULL;
CREATE INDEX leave_staff_idx   ON leave_applications (staff_id)   WHERE staff_id   IS NOT NULL;

CREATE TABLE timetable_periods (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    class_id    uuid        NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    section_id  uuid        NOT NULL REFERENCES sections(id) ON DELETE CASCADE,
    day         smallint    NOT NULL CHECK (day BETWEEN 1 AND 7),     -- 1 = Monday ... 7 = Sunday
    period_no   integer     NOT NULL CHECK (period_no > 0),
    start_time  time        NOT NULL,
    end_time    time        NOT NULL,
    is_break    boolean     NOT NULL DEFAULT false,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    CHECK (end_time > start_time),
    UNIQUE (class_id, section_id, day, period_no)
);

-- Break periods have no entry.
CREATE TABLE timetable_entries (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    period_id   uuid        NOT NULL UNIQUE REFERENCES timetable_periods(id) ON DELETE CASCADE,
    subject_id  uuid        NOT NULL REFERENCES subjects(id),
    staff_id    uuid        REFERENCES staff(id),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX timetable_entries_staff_idx ON timetable_entries (staff_id);

-- =====================================================================
-- PHASE 5 - Fees and payments
-- =====================================================================
CREATE TABLE fee_structures (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid          NOT NULL REFERENCES schools(id),
    session_id  uuid          NOT NULL REFERENCES academic_sessions(id),
    class_id    uuid          NOT NULL REFERENCES classes(id),
    fee_type    text          NOT NULL,          -- e.g. 'tuition', 'transport'
    amount      numeric(12,2) NOT NULL CHECK (amount >= 0),
    due_date    date          NOT NULL,
    created_at  timestamptz   NOT NULL DEFAULT now(),
    updated_at  timestamptz   NOT NULL DEFAULT now()
);
CREATE INDEX fee_structures_class_idx ON fee_structures (school_id, session_id, class_id);

-- Invoice status: 'overdue' is set by a daily job when due_date has passed.
-- Amount still to pay = amount - concessions - successful payments.
CREATE TABLE fee_invoices (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id      uuid          NOT NULL REFERENCES schools(id),
    enrollment_id  uuid          NOT NULL REFERENCES enrollments(id),
    structure_id   uuid          NOT NULL REFERENCES fee_structures(id),
    invoice_no     text          NOT NULL,        -- ADDED: human-readable number
    amount         numeric(12,2) NOT NULL CHECK (amount >= 0),
    due_date       date          NOT NULL,
    status         text          NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','paid','overdue')),
    created_at     timestamptz   NOT NULL DEFAULT now(),
    updated_at     timestamptz   NOT NULL DEFAULT now(),
    UNIQUE (enrollment_id, structure_id),
    UNIQUE (school_id, invoice_no)
);
CREATE INDEX fee_invoices_status_due_idx ON fee_invoices (school_id, status, due_date);

CREATE TABLE concessions (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid          NOT NULL REFERENCES schools(id),
    invoice_id  uuid          NOT NULL REFERENCES fee_invoices(id),
    amount      numeric(12,2) NOT NULL CHECK (amount > 0),
    reason      text          NOT NULL,
    granted_by  uuid          REFERENCES users(id),    -- ADDED
    created_at  timestamptz   NOT NULL DEFAULT now(),
    updated_at  timestamptz   NOT NULL DEFAULT now()
);
CREATE INDEX concessions_invoice_idx ON concessions (invoice_id);

-- INSERT-ONLY. Each row is a final outcome: record a payment only once the
-- result is known (keep "in progress" gateway orders in the app / queue).
-- A refund is a new row with status 'refunded' that points at the original.
CREATE TABLE payments (
    id                    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id             uuid          NOT NULL REFERENCES schools(id),
    invoice_id            uuid          NOT NULL REFERENCES fee_invoices(id),
    amount                numeric(12,2) NOT NULL CHECK (amount > 0),
    method                text          NOT NULL CHECK (method IN ('cash','upi','card','netbanking','cheque','other')),
    gateway_ref           text,
    status                text          NOT NULL CHECK (status IN ('success','failed','refunded')),
    paid_at               timestamptz   NOT NULL DEFAULT now(),
    refund_of_payment_id  uuid          REFERENCES payments(id),   -- ADDED
    received_by           uuid          REFERENCES users(id),      -- ADDED: staff who took cash/cheque
    created_at            timestamptz   NOT NULL DEFAULT now(),
    updated_at            timestamptz   NOT NULL DEFAULT now(),
    CHECK ((status = 'refunded') = (refund_of_payment_id IS NOT NULL))
);
-- A gateway reference can be credited only once.
CREATE UNIQUE INDEX payments_gateway_success_uq ON payments (gateway_ref)
    WHERE gateway_ref IS NOT NULL AND status = 'success';
CREATE INDEX payments_invoice_idx ON payments (invoice_id);

-- INSERT-ONLY. The PDF must exist before the row is inserted.
CREATE TABLE receipts (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    payment_id  uuid        NOT NULL UNIQUE REFERENCES payments(id),
    receipt_no  text        NOT NULL,
    file_path   text        NOT NULL,
    file_name   text        NOT NULL,
    file_type   text        NOT NULL DEFAULT 'application/pdf',
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (school_id, receipt_no)
);

CREATE TABLE fee_reminders (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    invoice_id  uuid        NOT NULL REFERENCES fee_invoices(id),
    channel     text        NOT NULL CHECK (channel IN ('in_app','email','sms','push','whatsapp')),
    sent_at     timestamptz NOT NULL DEFAULT now(),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX fee_reminders_invoice_idx ON fee_reminders (invoice_id, sent_at DESC);

-- =====================================================================
-- PHASE 6 - Diary, homework, exams and results
-- =====================================================================
CREATE TABLE diary_entries (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    class_id    uuid        NOT NULL REFERENCES classes(id),
    section_id  uuid        NOT NULL REFERENCES sections(id),
    subject_id  uuid        NOT NULL REFERENCES subjects(id),
    date        date        NOT NULL,
    content     text        NOT NULL,
    created_by  uuid        NOT NULL REFERENCES users(id),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX diary_class_date_idx ON diary_entries (school_id, class_id, section_id, date DESC);

CREATE TABLE homework (
    id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id        uuid        NOT NULL REFERENCES schools(id),
    class_id         uuid        NOT NULL REFERENCES classes(id),
    section_id       uuid        NOT NULL REFERENCES sections(id),
    subject_id       uuid        NOT NULL REFERENCES subjects(id),
    title            text        NOT NULL,
    description      text,
    due_date         date        NOT NULL,
    attachment_path  text,
    attachment_name  text,
    attachment_type  text,
    created_by       uuid        NOT NULL REFERENCES users(id),
    created_at       timestamptz NOT NULL DEFAULT now(),
    updated_at       timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX homework_class_due_idx ON homework (school_id, class_id, section_id, due_date DESC);

-- A student who has not submitted has no row; the tracker shows that as pending.
CREATE TABLE homework_submissions (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id     uuid        NOT NULL REFERENCES schools(id),
    homework_id   uuid        NOT NULL REFERENCES homework(id) ON DELETE CASCADE,
    student_id    uuid        NOT NULL REFERENCES students(id),
    file_path     text        NOT NULL,
    file_name     text        NOT NULL,
    file_type     text        NOT NULL,
    submitted_at  timestamptz NOT NULL DEFAULT now(),
    status        text        NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted','late','reviewed')),
    created_at    timestamptz NOT NULL DEFAULT now(),
    updated_at    timestamptz NOT NULL DEFAULT now(),
    UNIQUE (homework_id, student_id)
);
CREATE INDEX homework_submissions_student_idx ON homework_submissions (student_id);

CREATE TABLE notebook_checks (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    student_id  uuid        NOT NULL REFERENCES students(id),
    subject_id  uuid        NOT NULL REFERENCES subjects(id),
    date        date        NOT NULL,
    status      text        NOT NULL CHECK (status IN ('checked','not_checked','incomplete')),
    remark      text,
    checked_by  uuid        NOT NULL REFERENCES users(id),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (student_id, subject_id, date)
);
CREATE INDEX notebook_checks_school_date_idx ON notebook_checks (school_id, date);

CREATE TABLE exams (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id     uuid        NOT NULL REFERENCES schools(id),
    session_id    uuid        NOT NULL REFERENCES academic_sessions(id),
    name          text        NOT NULL,
    type          text        NOT NULL CHECK (type IN ('unit_test','mid_term','final','other')),
    is_published  boolean     NOT NULL DEFAULT false,     -- results visible to parents and students
    created_at    timestamptz NOT NULL DEFAULT now(),
    updated_at    timestamptz NOT NULL DEFAULT now(),
    UNIQUE (session_id, name)
);

CREATE TABLE exam_subjects (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid          NOT NULL REFERENCES schools(id),
    exam_id     uuid          NOT NULL REFERENCES exams(id) ON DELETE CASCADE,
    class_id    uuid          NOT NULL REFERENCES classes(id),
    subject_id  uuid          NOT NULL REFERENCES subjects(id),
    date        date          NOT NULL,
    time        time,
    max_marks   numeric(6,2)  NOT NULL CHECK (max_marks > 0),
    created_at  timestamptz   NOT NULL DEFAULT now(),
    updated_at  timestamptz   NOT NULL DEFAULT now(),
    UNIQUE (exam_id, class_id, subject_id)
);

CREATE TABLE marks (
    id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id        uuid          NOT NULL REFERENCES schools(id),
    exam_subject_id  uuid          NOT NULL REFERENCES exam_subjects(id) ON DELETE CASCADE,
    enrollment_id    uuid          NOT NULL REFERENCES enrollments(id),
    marks            numeric(6,2)  CHECK (marks >= 0),
    is_absent        boolean       NOT NULL DEFAULT false,   -- ADDED: absent in the exam
    grade            text,
    entered_by       uuid          NOT NULL REFERENCES users(id),
    created_at       timestamptz   NOT NULL DEFAULT now(),
    updated_at       timestamptz   NOT NULL DEFAULT now(),
    UNIQUE (exam_subject_id, enrollment_id),
    CHECK (NOT is_absent OR marks IS NULL)
);
CREATE INDEX marks_enrollment_idx ON marks (enrollment_id);

CREATE TABLE answer_papers (
    id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id        uuid        NOT NULL REFERENCES schools(id),
    exam_subject_id  uuid        NOT NULL REFERENCES exam_subjects(id) ON DELETE CASCADE,
    enrollment_id    uuid        NOT NULL REFERENCES enrollments(id),
    file_path        text        NOT NULL,
    file_name        text        NOT NULL,
    file_type        text        NOT NULL,
    uploaded_by      uuid        REFERENCES users(id),
    created_at       timestamptz NOT NULL DEFAULT now(),
    updated_at       timestamptz NOT NULL DEFAULT now(),
    UNIQUE (exam_subject_id, enrollment_id)
);

CREATE TABLE report_cards (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id      uuid          NOT NULL REFERENCES schools(id),
    enrollment_id  uuid          NOT NULL REFERENCES enrollments(id),
    exam_id        uuid          NOT NULL REFERENCES exams(id),
    total          numeric(8,2),
    percentage     numeric(5,2)  CHECK (percentage BETWEEN 0 AND 100),
    grade          text,
    file_path      text,                    -- NULL until the PDF has been generated
    file_name      text,
    file_type      text,
    created_at     timestamptz   NOT NULL DEFAULT now(),
    updated_at     timestamptz   NOT NULL DEFAULT now(),
    UNIQUE (enrollment_id, exam_id)
);

-- =====================================================================
-- PHASE 7 - Circulars, messages, notifications, calendar and PTM
-- =====================================================================
-- target = 'class' needs class_id (section_id optional); other targets leave both NULL.
CREATE TABLE circulars (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id     uuid        NOT NULL REFERENCES schools(id),
    title         text        NOT NULL,
    body          text        NOT NULL,
    target        text        NOT NULL DEFAULT 'all'
                  CHECK (target IN ('all','teachers','parents','students','class')),
    class_id      uuid        REFERENCES classes(id),
    section_id    uuid        REFERENCES sections(id),
    published_by  uuid        NOT NULL REFERENCES users(id),
    published_at  timestamptz,                -- NULL = draft
    created_at    timestamptz NOT NULL DEFAULT now(),
    updated_at    timestamptz NOT NULL DEFAULT now(),
    CHECK (target <> 'class' OR class_id IS NOT NULL)
);
CREATE INDEX circulars_school_published_idx ON circulars (school_id, published_at DESC);

CREATE TABLE circular_attachments (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id    uuid        NOT NULL REFERENCES schools(id),
    circular_id  uuid        NOT NULL REFERENCES circulars(id) ON DELETE CASCADE,
    file_path    text        NOT NULL,
    file_name    text        NOT NULL,
    file_type    text        NOT NULL,
    created_at   timestamptz NOT NULL DEFAULT now(),
    updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX circular_attachments_circular_idx ON circular_attachments (circular_id);

CREATE TABLE conversations (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    type        text        NOT NULL DEFAULT 'direct' CHECK (type IN ('direct','group')),
    title       text,                          -- ADDED: for group chats
    created_by  uuid        NOT NULL REFERENCES users(id),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE conversation_participants (
    id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id        uuid        NOT NULL REFERENCES schools(id),
    conversation_id  uuid        NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    user_id          uuid        NOT NULL REFERENCES users(id),
    last_read_at     timestamptz,
    created_at       timestamptz NOT NULL DEFAULT now(),
    updated_at       timestamptz NOT NULL DEFAULT now(),
    UNIQUE (conversation_id, user_id)
);
CREATE INDEX conversation_participants_user_idx ON conversation_participants (user_id);

CREATE TABLE messages (
    id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id        uuid        NOT NULL REFERENCES schools(id),
    conversation_id  uuid        NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    sender_id        uuid        NOT NULL REFERENCES users(id),
    body             text        NOT NULL,
    sent_at          timestamptz NOT NULL DEFAULT now(),
    created_at       timestamptz NOT NULL DEFAULT now(),
    updated_at       timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX messages_conversation_time_idx ON messages (conversation_id, sent_at DESC);

-- In-app inbox (the bell). Delivery over email / SMS / push is tracked in notification_log.
CREATE TABLE notifications (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    user_id     uuid        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type        text        NOT NULL,          -- 'fee','attendance','circular','exam','leave','gate','message',...
    title       text        NOT NULL,
    body        text        NOT NULL,
    data        jsonb       NOT NULL DEFAULT '{}'::jsonb,   -- ADDED: ids for the deep link
    is_read     boolean     NOT NULL DEFAULT false,
    read_at     timestamptz,                   -- ADDED
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX notifications_user_time_idx ON notifications (user_id, created_at DESC);
CREATE INDEX notifications_user_unread_idx ON notifications (user_id) WHERE NOT is_read;

CREATE TABLE notification_rules (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    type        text        NOT NULL,
    channel     text        NOT NULL CHECK (channel IN ('in_app','email','sms','push','whatsapp')),
    enabled     boolean     NOT NULL DEFAULT true,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (school_id, type, channel)
);

-- Also the queue the background worker reads: rows with status 'queued'.
CREATE TABLE notification_log (
    id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id        uuid        NOT NULL REFERENCES schools(id),
    notification_id  uuid        NOT NULL REFERENCES notifications(id) ON DELETE CASCADE,
    channel          text        NOT NULL CHECK (channel IN ('in_app','email','sms','push','whatsapp')),
    status           text        NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','sent','failed')),
    attempts         integer     NOT NULL DEFAULT 0,      -- ADDED
    error            text,                                -- ADDED
    sent_at          timestamptz,
    created_at       timestamptz NOT NULL DEFAULT now(),
    updated_at       timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX notification_log_queue_idx ON notification_log (created_at) WHERE status = 'queued';
CREATE INDEX notification_log_notification_idx ON notification_log (notification_id);

-- class_id / section_id NULL = whole school
CREATE TABLE calendar_events (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id    uuid        NOT NULL REFERENCES schools(id),
    title        text        NOT NULL,
    description  text,                          -- ADDED
    type         text        NOT NULL DEFAULT 'event' CHECK (type IN ('event','holiday','exam','ptm','other')),
    start_date   date        NOT NULL,
    end_date     date        NOT NULL,
    class_id     uuid        REFERENCES classes(id),
    section_id   uuid        REFERENCES sections(id),
    created_by   uuid        REFERENCES users(id),
    created_at   timestamptz NOT NULL DEFAULT now(),
    updated_at   timestamptz NOT NULL DEFAULT now(),
    CHECK (end_date >= start_date)
);
CREATE INDEX calendar_events_school_start_idx ON calendar_events (school_id, start_date);

CREATE TABLE ptm_slots (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id     uuid        NOT NULL REFERENCES schools(id),
    staff_id      uuid        NOT NULL REFERENCES staff(id) ON DELETE CASCADE,
    date          date        NOT NULL,
    start_time    time        NOT NULL,
    end_time      time        NOT NULL,
    is_available  boolean     NOT NULL DEFAULT true,
    created_at    timestamptz NOT NULL DEFAULT now(),
    updated_at    timestamptz NOT NULL DEFAULT now(),
    CHECK (end_time > start_time),
    UNIQUE (staff_id, date, start_time)
);

CREATE TABLE ptm_bookings (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id    uuid        NOT NULL REFERENCES schools(id),
    slot_id      uuid        NOT NULL REFERENCES ptm_slots(id) ON DELETE CASCADE,
    student_id   uuid        NOT NULL REFERENCES students(id),
    guardian_id  uuid        NOT NULL REFERENCES guardians(id),
    status       text        NOT NULL DEFAULT 'requested'
                 CHECK (status IN ('requested','confirmed','declined','completed','cancelled')),
    remark       text,
    created_at   timestamptz NOT NULL DEFAULT now(),
    updated_at   timestamptz NOT NULL DEFAULT now()
);
-- A slot can hold only one live booking.
CREATE UNIQUE INDEX ptm_one_live_booking_uq ON ptm_bookings (slot_id) WHERE status IN ('requested','confirmed');
CREATE INDEX ptm_bookings_student_idx  ON ptm_bookings (student_id);
CREATE INDEX ptm_bookings_guardian_idx ON ptm_bookings (guardian_id);

-- =====================================================================
-- PHASE 8 - Documents, gallery and bulk import
-- =====================================================================
-- class_id / section_id / student_id narrow the audience; all NULL = whole school.
CREATE TABLE documents (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id    uuid        NOT NULL REFERENCES schools(id),
    type         text        NOT NULL CHECK (type IN ('roll_slip','report_card','receipt','study_material','other')),
    title        text        NOT NULL,          -- ADDED
    class_id     uuid        REFERENCES classes(id),
    section_id   uuid        REFERENCES sections(id),
    student_id   uuid        REFERENCES students(id),   -- ADDED: for per-student files such as roll slips
    file_path    text        NOT NULL,
    file_name    text        NOT NULL,
    file_type    text        NOT NULL,
    uploaded_by  uuid        REFERENCES users(id),
    created_at   timestamptz NOT NULL DEFAULT now(),
    updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX documents_school_type_idx ON documents (school_id, type, class_id);
CREATE INDEX documents_student_idx ON documents (student_id) WHERE student_id IS NOT NULL;

CREATE TABLE download_history (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id      uuid        NOT NULL REFERENCES schools(id),
    document_id    uuid        NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    user_id        uuid        NOT NULL REFERENCES users(id),
    downloaded_at  timestamptz NOT NULL DEFAULT now(),
    created_at     timestamptz NOT NULL DEFAULT now(),
    updated_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX download_history_user_idx ON download_history (user_id, downloaded_at DESC);

CREATE TABLE gallery_albums (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    title       text        NOT NULL,
    type        text        NOT NULL DEFAULT 'event' CHECK (type IN ('event','class')),
    class_id    uuid        REFERENCES classes(id),
    created_by  uuid        REFERENCES users(id),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now(),
    CHECK (type <> 'class' OR class_id IS NOT NULL)
);

CREATE TABLE gallery_photos (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    album_id    uuid        NOT NULL REFERENCES gallery_albums(id) ON DELETE CASCADE,
    file_path   text        NOT NULL,
    file_name   text        NOT NULL,
    file_type   text        NOT NULL,
    caption     text,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX gallery_photos_album_idx ON gallery_photos (album_id);

-- Flow from the UI spec: template download -> upload -> preview -> confirm.
CREATE TABLE import_jobs (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    type        text        NOT NULL CHECK (type IN ('students','guardians','staff','fees','marks')),
    file_path   text        NOT NULL,
    file_name   text        NOT NULL,                 -- ADDED
    status      text        NOT NULL DEFAULT 'uploaded'
                CHECK (status IN ('uploaded','previewed','confirmed','processing','completed','failed')),
    total_rows  integer,                              -- ADDED
    error_rows  integer,                              -- ADDED
    report      jsonb,                                -- ADDED: row-level errors for the preview screen
    created_by  uuid        NOT NULL REFERENCES users(id),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX import_jobs_school_idx ON import_jobs (school_id, created_at DESC);

-- =====================================================================
-- 9. ADDED tables (not in the sheet): QR gate entry/exit and audit trail
--    These come from the feature set agreed earlier (QR ID cards, entry/exit
--    by authorised staff, parent alerts). Drop them if that feature is cut.
-- =====================================================================
CREATE TABLE student_qr_cards (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id   uuid        NOT NULL REFERENCES schools(id),
    student_id  uuid        NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    token_hash  text        NOT NULL UNIQUE,         -- the QR holds a random token; only its hash is stored
    expires_on  date,
    revoked_at  timestamptz,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX student_one_active_qr_uq ON student_qr_cards (student_id) WHERE revoked_at IS NULL;

CREATE TABLE gate_events (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id    uuid        NOT NULL REFERENCES schools(id),
    student_id   uuid        NOT NULL REFERENCES students(id),
    event_type   text        NOT NULL CHECK (event_type IN ('entry','exit')),
    occurred_at  timestamptz NOT NULL DEFAULT now(),
    method       text        NOT NULL CHECK (method IN ('qr','manual')),
    recorded_by  uuid        NOT NULL REFERENCES users(id),
    qr_card_id   uuid        REFERENCES student_qr_cards(id),
    note         text,
    created_at   timestamptz NOT NULL DEFAULT now(),
    updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX gate_events_student_time_idx ON gate_events (student_id, occurred_at DESC);
CREATE INDEX gate_events_school_time_idx  ON gate_events (school_id, occurred_at DESC);

-- INSERT-ONLY record of sensitive changes (attendance edits, QR reissue, marks changes, ...)
CREATE TABLE audit_logs (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id      uuid        REFERENCES schools(id),
    actor_user_id  uuid        REFERENCES users(id),
    action         text        NOT NULL,             -- 'attendance.update', 'qr.reissue', ...
    entity_type    text        NOT NULL,
    entity_id      uuid,
    changes        jsonb,
    ip_address     inet,
    created_at     timestamptz NOT NULL DEFAULT now(),
    updated_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX audit_entity_idx      ON audit_logs (entity_type, entity_id);
CREATE INDEX audit_school_time_idx ON audit_logs (school_id, created_at DESC);

-- =====================================================================
-- 10. Triggers and automatic indexes
-- =====================================================================
-- 10a. Keep updated_at fresh on every table that may be updated.
CREATE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 10b. Insert-only tables: reject UPDATE and DELETE.
CREATE FUNCTION forbid_modification() RETURNS trigger AS $$
BEGIN
    RAISE EXCEPTION '% is insert-only: % is not allowed', TG_TABLE_NAME, TG_OP
        USING ERRCODE = 'integrity_constraint_violation';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_payments_insert_only   BEFORE UPDATE OR DELETE ON payments   FOR EACH ROW EXECUTE FUNCTION forbid_modification();
CREATE TRIGGER trg_receipts_insert_only   BEFORE UPDATE OR DELETE ON receipts   FOR EACH ROW EXECUTE FUNCTION forbid_modification();
CREATE TRIGGER trg_audit_logs_insert_only BEFORE UPDATE OR DELETE ON audit_logs FOR EACH ROW EXECUTE FUNCTION forbid_modification();

-- 10c. Marks cannot exceed the maximum marks of the exam subject.
CREATE FUNCTION check_marks_within_max() RETURNS trigger AS $$
DECLARE
    max_allowed numeric;
BEGIN
    IF NEW.marks IS NOT NULL THEN
        SELECT max_marks INTO max_allowed FROM exam_subjects WHERE id = NEW.exam_subject_id;
        IF NEW.marks > max_allowed THEN
            RAISE EXCEPTION 'marks % exceed max_marks % for exam_subject %', NEW.marks, max_allowed, NEW.exam_subject_id
                USING ERRCODE = 'check_violation';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_marks_within_max BEFORE INSERT OR UPDATE OF marks, exam_subject_id ON marks
    FOR EACH ROW EXECUTE FUNCTION check_marks_within_max();

-- 10d. Create the updated_at trigger on every table (except the insert-only ones)
--      and a school_id index on every table that has school_id.
DO $$
DECLARE
    t record;
BEGIN
    FOR t IN
        SELECT c.table_name
        FROM information_schema.columns c
        JOIN information_schema.tables tb
          ON tb.table_schema = c.table_schema AND tb.table_name = c.table_name AND tb.table_type = 'BASE TABLE'
        WHERE c.table_schema = 'public'
          AND c.column_name = 'updated_at'
          AND c.table_name NOT IN ('payments', 'receipts', 'audit_logs')
    LOOP
        EXECUTE format('CREATE TRIGGER %I BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION set_updated_at()',
                       'trg_' || t.table_name || '_updated', t.table_name);
    END LOOP;

    FOR t IN
        SELECT c.table_name
        FROM information_schema.columns c
        JOIN information_schema.tables tb
          ON tb.table_schema = c.table_schema AND tb.table_name = c.table_name AND tb.table_type = 'BASE TABLE'
        WHERE c.table_schema = 'public' AND c.column_name = 'school_id' AND c.table_name <> 'schools'
    LOOP
        EXECUTE format('CREATE INDEX IF NOT EXISTS %I ON %I (school_id)', 'idx_' || t.table_name || '_school', t.table_name);
    END LOOP;
END $$;