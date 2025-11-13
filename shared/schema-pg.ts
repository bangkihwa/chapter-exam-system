// PostgreSQL 스키마 (배포 환경용)
import { pgTable, text, integer, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Students table
export const students = pgTable("students", {
  id: serial("id").primaryKey(),
  studentId: text("student_id").notNull().unique(),
  studentName: text("student_name").notNull(),
  grade: text("grade").notNull(),
  phone: text("phone"),
});

export const studentsRelations = relations(students, ({ many }) => ({
  testResults: many(testResults),
}));

// Questions table (answer key)
export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  questionId: text("question_id").notNull().unique(),
  unit: text("unit").notNull(),
  type: text("type").notNull(),
  answer: text("answer").notNull(),
  textbook: text("textbook").notNull().default("화학 프리미엄"),
});

// Test results table
export const testResults = pgTable("test_results", {
  id: serial("id").primaryKey(),
  studentId: text("student_id").notNull(),
  studentName: text("student_name").notNull(),
  textbook: text("textbook").notNull(),
  unit: text("unit").notNull(),
  submittedAt: timestamp("submitted_at").notNull().defaultNow(),
  achievementRate: integer("achievement_rate").notNull(),
  score: integer("score").notNull(),
  totalQuestions: integer("total_questions").notNull(),
  correctAnswers: integer("correct_answers").notNull(),
  feedback: text("feedback"),
  answers: text("answers").notNull(), // JSON string of student answers
});

export const testResultsRelations = relations(testResults, ({ one }) => ({
  student: one(students, {
    fields: [testResults.studentId],
    references: [students.studentId],
  }),
}));

// Settings table for app configuration
export const settings = pgTable("settings", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertSettingSchema = createInsertSchema(settings).omit({
  id: true,
  updatedAt: true,
});

export type Setting = typeof settings.$inferSelect;
export type InsertSetting = z.infer<typeof insertSettingSchema>;

// Insert schemas
export const insertStudentSchema = createInsertSchema(students).omit({
  id: true,
});

export const insertQuestionSchema = createInsertSchema(questions).omit({
  id: true,
});

export const insertTestResultSchema = createInsertSchema(testResults).omit({
  id: true,
  submittedAt: true,
});

// Types
export type Student = typeof students.$inferSelect;
export type InsertStudent = z.infer<typeof insertStudentSchema>;

export type Question = typeof questions.$inferSelect;
export type InsertQuestion = z.infer<typeof insertQuestionSchema>;

export type TestResult = typeof testResults.$inferSelect;
export type InsertTestResult = z.infer<typeof insertTestResultSchema>;

// Additional schemas for API
export const studentAnswerSchema = z.object({
  questionId: z.string(),
  answer: z.string(),
});

export type StudentAnswer = z.infer<typeof studentAnswerSchema>;

export const submitTestSchema = z.object({
  studentId: z.string(),
  studentName: z.string(),
  unit: z.string(),
  answers: z.array(studentAnswerSchema),
});

export type SubmitTest = z.infer<typeof submitTestSchema>;

export const loginSchema = z.object({
  studentId: z.string().min(1, "학생 ID를 입력해주세요"),
  studentName: z.string().min(1, "이름을 입력해주세요"),
});

export type Login = z.infer<typeof loginSchema>;

// Constants
export const units = [
  "1주차 - 주기율표 & 화학식",
  "2주차 - 원자의 구조",
  "3주차 - 화학 결합",
  "4주차 - 결합의 극성 & 분자모양",
  "5주차 - 몰(mol)",
  "6주차 - 몰농도(M)",
  "7-8주차 - 화학 반응식",
  "9주차 - 물의 자동이온화",
  "10주차 - 산과 염기 기초 중화반응",
  "11주차 - 중화 반응",
  "12주차 - 중화 적정",
  "13-15주차 - 화학 평형",
] as const;

export type Unit = typeof units[number];

export const TEXTBOOK_NAME = "화학 프리미엄";

