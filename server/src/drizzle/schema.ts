import { sql } from "drizzle-orm";
import { check, integer, pgEnum, pgTable, text, time, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const jobTypeEnum = pgEnum('job_type', [
    'full_time',
    'part_time',
    'internship',
    'contract'
]);

export const workplaceType = pgEnum('workplace_type', [
    'on_site',
    'remote',
    'hybrid'
]);

export const currentStatus = pgEnum('current_status', [
    'applied',
    'shortlisted',
    'rejected',
    'offered',
    'interview_scheduled',
    'interview_completed'
]);

export const documentTypeEnum = pgEnum("document_type", [
    "resume",
    "cover_letter",
    "certificate",
    "portfolio",
    "other"
]);

export const interviewTypeEnum = pgEnum('interview_type', [
    'hr',
    'technical',
    'screening',
    'behavioral'
]);

export const interviewStatusEnum = pgEnum('interview_status', [
    'scheduled',
    'completed',
    'cancelled',
    'rescheduled'
]);

export const interviewOutcomeEnum = pgEnum('interview_outcome', [
    'pending',
    'passed',
    'failed'
]);

export const users = pgTable('users', {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({ length: 255 }).notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    password: varchar({ length: 255 }).notNull(),
    created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp({ withTimezone: true }).defaultNow().notNull()
});

export const applications = pgTable('applications', {
    id: uuid().primaryKey().defaultRandom(),
    user_id: uuid().notNull().references(() => users.id, { onDelete: 'cascade' }),
    title: varchar({ length: 255 }).notNull(),
    company_name: varchar({ length: 255 }).notNull(),
    job_type: jobTypeEnum().notNull(),
    workplace_type: workplaceType().notNull(),
    current_status: currentStatus().notNull().default('applied'),
    url: text(),
    date: timestamp({ withTimezone: true }).notNull(),
    created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp({ withTimezone: true }).defaultNow().notNull()
});

export const resources = pgTable('resources', {
    id: uuid().primaryKey().defaultRandom(),
    user_id: uuid().notNull().references(() => users.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
    url: text().notNull(),
    created_at: timestamp({ withTimezone: true }).defaultNow().notNull()
});

export const documents = pgTable('documents', {
    id: uuid().primaryKey().defaultRandom(),
    user_id: uuid().notNull().references(() => users.id, { onDelete: 'cascade' }),
    name: varchar({ length: 255 }).notNull(),
    type: documentTypeEnum().notNull().default('other'),
    file_path: text().notNull(),
    original_file_name: varchar({ length: 255 }).notNull(),
    mime_type: varchar({ length: 100 }).notNull(),
    file_size: integer().notNull(),
    created_at: timestamp({ withTimezone: true }).defaultNow().notNull()
});

export const interviews = pgTable('interviews', {
    id: uuid().primaryKey().defaultRandom(),
    user_id: uuid().notNull().references(() => users.id, { onDelete: 'cascade' }),
    application_id: uuid().notNull().references(() => applications.id, { onDelete: 'cascade' }),
    type: interviewTypeEnum().notNull(),
    date: timestamp({ withTimezone: true }).notNull(),
    time: time().notNull(),
    duration_minutes: integer().notNull(),
    location: varchar({ length: 255 }),
    meeting_url: text(),
    status: interviewStatusEnum().notNull().default('scheduled'),
    outcome: interviewOutcomeEnum().notNull().default('pending'),
    created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp({ withTimezone: true }).defaultNow().notNull()
}, (table) => [
    check(
        'interview_duration_positive',
        sql`${table.duration_minutes} > 0`
    )
]);