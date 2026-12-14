import { pgEnum, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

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