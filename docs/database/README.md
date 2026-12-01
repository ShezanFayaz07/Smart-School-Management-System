# Database schema (Team 1)

- `school_platform_schema_v2.sql`: full PostgreSQL 15+ schema, 54 tables from the instruction sheet plus 4 extras (see the comments in the file).
- This is the reference design. The real schema changes will go through migrations (Prisma/TypeORM, to be decided).
- To try it locally: `psql -d yourdb -f school_platform_schema_v2.sql`
- Open questions for the team: QR gate entry (section 9), independent student login, parents across schools, who can publish notices.

## ER Diagrams

[ER Diagrams](School_Platform_ER_Diagrams.pdf)