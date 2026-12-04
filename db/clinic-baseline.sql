CREATE TYPE "public"."appt_status" AS ENUM('SCHEDULED', 'CONFIRMED', 'WAITING', 'ENGAGED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'NO_SHOW');--> statement-breakpoint
CREATE TYPE "public"."attendance_status" AS ENUM('PRESENT', 'ABSENT', 'HALF_DAY', 'ON_LEAVE');--> statement-breakpoint
CREATE TYPE "public"."correction_status" AS ENUM('PENDING', 'APPROVED', 'REJECTED');--> statement-breakpoint
CREATE TYPE "public"."correction_type" AS ENUM('MISSED_CLOCK_IN', 'MISSED_CLOCK_OUT', 'WRONG_TIME', 'OTHER');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('SUPER_ADMIN', 'CLINIC_ADMIN', 'GENERAL_DOCTOR', 'ASSISTANT_DOCTOR', 'RECEPTIONIST', 'LAB_TECHNICIAN', 'VENDOR');--> statement-breakpoint
CREATE TYPE "public"."blood_group" AS ENUM('O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'A1+', 'A1-', 'A1B+', 'A1B-', 'A2+', 'A2-', 'A2B+', 'A2B-', 'B1+');--> statement-breakpoint
CREATE TYPE "public"."gender" AS ENUM('MALE', 'FEMALE', 'OTHER');--> statement-breakpoint
CREATE TYPE "public"."relation" AS ENUM('CHILD', 'PARENT', 'BROTHER_SISTER', 'HUSBAND_WIFE', 'GRANDCHILD', 'GRANDPARENT', 'UNCLE_AUNT', 'NEPHEW_NIECE', 'COUSIN');--> statement-breakpoint
CREATE TYPE "public"."lab_order_status" AS ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "public"."lab_stage_status" AS ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED');--> statement-breakpoint
CREATE TYPE "public"."half_day_slot" AS ENUM('MORNING', 'AFTERNOON');--> statement-breakpoint
CREATE TYPE "public"."leave_status" AS ENUM('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "public"."leave_type" AS ENUM('FULL_DAY', 'HALF_DAY', 'EMERGENCY', 'SICK', 'PERMISSION');--> statement-breakpoint
CREATE TYPE "public"."po_status" AS ENUM('PENDING', 'PARTIALLY_DELIVERED', 'DELIVERED', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "public"."payment_mode" AS ENUM('CASH', 'GPAY', 'PAYTM', 'DEBIT_CARD', 'CREDIT_CARD', 'OTHER');--> statement-breakpoint
CREATE TYPE "public"."visit_status" AS ENUM('DRAFT', 'COMPLETED');--> statement-breakpoint
CREATE TYPE "public"."visit_type" AS ENUM('NEW_PROBLEM', 'FOLLOW_UP', 'EMERGENCY', 'ROUTINE');--> statement-breakpoint
CREATE TYPE "public"."plan_status" AS ENUM('DRAFT', 'ACTIVE', 'COMPLETED', 'PAUSED');--> statement-breakpoint
CREATE TYPE "public"."invoice_payment_status" AS ENUM('UNPAID', 'PARTIALLY_PAID', 'PAID');--> statement-breakpoint
CREATE TABLE "activity_logs" (
	"log_id" text PRIMARY KEY NOT NULL,
	"clinic_id" text NOT NULL,
	"date_string" text NOT NULL,
	"type" text NOT NULL,
	"message" text NOT NULL,
	"user_id" text NOT NULL,
	"user_name" text NOT NULL,
	"user_role" text,
	"related_entity_type" text,
	"related_entity_id" text,
	"metadata" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "appointment_categories" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"color" text DEFAULT '#6B7280',
	"clinic_id" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "appointment_categories_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "appointments" (
	"appointment_id" text PRIMARY KEY NOT NULL,
	"patient_id" text NOT NULL,
	"patient_name" text NOT NULL,
	"clinic_id" text NOT NULL,
	"doctor_id" text NOT NULL,
	"doctor_name" text NOT NULL,
	"appointment_date" timestamp with time zone NOT NULL,
	"duration_minutes" bigint DEFAULT 30 NOT NULL,
	"category_id" text,
	"category_name" text,
	"category_color" text,
	"status" "appt_status" DEFAULT 'SCHEDULED' NOT NULL,
	"is_walk_in" boolean DEFAULT false NOT NULL,
	"token_number" text,
	"abha_id" text,
	"planned_procedures" text,
	"notes" text,
	"visit_id" text,
	"surgery_type_id" text,
	"surgery_type_name" text,
	"referred_by_id" text,
	"referred_by_name" text,
	"referral_source_id" text,
	"referral_sub_type" text,
	"is_referral" boolean DEFAULT false,
	"chief_doctor_revenue" numeric(12, 2),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_by" text
);
--> statement-breakpoint
CREATE TABLE "appointment_slots" (
	"slot_key" text PRIMARY KEY NOT NULL,
	"doctor_id" text NOT NULL,
	"appointment_id" text NOT NULL,
	"booked_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "attendance_records" (
	"record_id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"user_name" text NOT NULL,
	"user_role" text NOT NULL,
	"clinic_id" text NOT NULL,
	"date" timestamp with time zone NOT NULL,
	"date_string" text NOT NULL,
	"clock_in" timestamp with time zone,
	"clock_out" timestamp with time zone,
	"hours_worked" numeric(5, 2) DEFAULT '0',
	"status" "attendance_status" DEFAULT 'ABSENT' NOT NULL,
	"recorded_by" text NOT NULL,
	"has_correction_request" boolean DEFAULT false,
	"correction_request_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_by" text
);
--> statement-breakpoint
CREATE TABLE "attendance_corrections" (
	"correction_id" text PRIMARY KEY NOT NULL,
	"attendance_record_id" text NOT NULL,
	"requested_by" text NOT NULL,
	"requested_by_name" text NOT NULL,
	"requester_role" text NOT NULL,
	"clinic_id" text NOT NULL,
	"date" timestamp with time zone NOT NULL,
	"date_string" text NOT NULL,
	"request_type" "correction_type" NOT NULL,
	"original_clock_in" timestamp with time zone,
	"original_clock_out" timestamp with time zone,
	"requested_clock_in" timestamp with time zone,
	"requested_clock_out" timestamp with time zone,
	"reason" text NOT NULL,
	"status" "correction_status" DEFAULT 'PENDING' NOT NULL,
	"reviewed_by" text,
	"reviewed_by_name" text,
	"reviewed_at" timestamp with time zone,
	"review_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "clinical_note_lookups" (
	"id" text PRIMARY KEY NOT NULL,
	"category" text NOT NULL,
	"name" text NOT NULL,
	"clinic_id" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "clinical_notes" (
	"note_id" text PRIMARY KEY NOT NULL,
	"patient_id" text NOT NULL,
	"clinic_id" text NOT NULL,
	"doctor_id" text NOT NULL,
	"doctor_name" text NOT NULL,
	"date" timestamp with time zone DEFAULT now() NOT NULL,
	"chief_complaints" jsonb DEFAULT '[]'::jsonb,
	"observations" jsonb DEFAULT '[]'::jsonb,
	"diagnoses" jsonb DEFAULT '[]'::jsonb,
	"investigations" jsonb DEFAULT '[]'::jsonb,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "clinics" (
	"clinic_id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"address" text,
	"phone" text,
	"email" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text
);
--> statement-breakpoint
CREATE TABLE "clinic_settings" (
	"clinic_id" text PRIMARY KEY NOT NULL,
	"general_doctor_base_daily_pay" numeric(10, 2) DEFAULT '2000',
	"general_doctor_daily_work_hours" numeric(4, 1) DEFAULT '7',
	"general_doctor_daily_revenue_target" numeric(10, 2) DEFAULT '20000',
	"general_doctor_monthly_revenue_target" numeric(10, 2) DEFAULT '600000',
	"general_doctor_monthly_target_cap" numeric(10, 2) DEFAULT '100000',
	"assistant_monthly_base_pay" numeric(10, 2) DEFAULT '18000',
	"assistant_daily_work_hours" numeric(4, 1) DEFAULT '8',
	"receptionist_monthly_base_pay" numeric(10, 2) DEFAULT '15000',
	"receptionist_daily_work_hours" numeric(4, 1) DEFAULT '8',
	"receptionist_overtime_rate" numeric(4, 1) DEFAULT '1.5',
	"receptionist_weekly_bonus" numeric(10, 2) DEFAULT '0',
	"working_days_per_month" numeric(2, 0) DEFAULT '26',
	"referral_incentive_amount" numeric(10, 2) DEFAULT '1500',
	"weekly_attendance_bonus_amount" numeric(10, 2) DEFAULT '500',
	"working_hours" jsonb DEFAULT '{"start":"09:00","end":"20:00"}'::jsonb
);
--> statement-breakpoint
CREATE TABLE "counters" (
	"key" text PRIMARY KEY NOT NULL,
	"value" bigint DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "drugs" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"default_strength" text,
	"default_strength_unit" text,
	"default_duration" text,
	"default_duration_unit" text,
	"default_frequency" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"clinic_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "drugs_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "file_tags" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"clinic_id" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "file_tags_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "incentive_records" (
	"incentive_id" text PRIMARY KEY NOT NULL,
	"recipient_user_id" text NOT NULL,
	"recipient_user_name" text NOT NULL,
	"clinic_id" text NOT NULL,
	"type" text NOT NULL,
	"amount" numeric(10, 2) NOT NULL,
	"date" timestamp with time zone NOT NULL,
	"date_string" text NOT NULL,
	"referred_patient_id" text,
	"referred_patient_name" text,
	"surgery_type_id" text,
	"surgery_type_name" text,
	"chief_doctor_revenue" numeric(12, 2),
	"week_start_date" text,
	"week_end_date" text,
	"task_type_id" text,
	"task_type_name" text,
	"patient_id" text,
	"description" text,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"uid" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"phone" text,
	"role" "user_role" NOT NULL,
	"primary_clinic_id" text,
	"clinic_ids" text[] NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"lab_id" text,
	"vendor_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "patients" (
	"patient_id" text PRIMARY KEY NOT NULL,
	"practo_patient_id" text,
	"name" text NOT NULL,
	"gender" "gender" NOT NULL,
	"date_of_birth" timestamp with time zone,
	"age" bigint,
	"blood_group" "blood_group",
	"primary_phone" text NOT NULL,
	"secondary_phone" text,
	"email" text,
	"anniversary" timestamp with time zone,
	"address" jsonb,
	"referred_by_id" text,
	"referred_by_name" text,
	"referred_relation" text,
	"referred_patient_id" text,
	"medical_history" text[] DEFAULT '{}',
	"other_history" text,
	"past_diseases" text[] DEFAULT '{}',
	"allergies" text[] DEFAULT '{}',
	"previous_medicine_intake" text,
	"baseline_vitals" jsonb,
	"general_notes" text,
	"groups" text[] DEFAULT '{}',
	"family_members" jsonb DEFAULT '[]'::jsonb,
	"language_preference" text DEFAULT 'English',
	"registered_clinic_id" text NOT NULL,
	"primary_doctor_id" text,
	"primary_doctor_name" text,
	"advance_balance" numeric(10, 2) DEFAULT '0',
	"total_due" numeric(10, 2) DEFAULT '0',
	"total_paid" numeric(10, 2) DEFAULT '0',
	"last_visit_date" timestamp with time zone,
	"last_visit_clinic_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_by" text
);
--> statement-breakpoint
CREATE TABLE "patient_groups" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"clinic_id" text NOT NULL,
	"patient_count" bigint DEFAULT 0,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text NOT NULL,
	CONSTRAINT "patient_groups_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "referral_sources" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "referral_sources_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "medical_conditions" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "medical_conditions_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "reminders" (
	"reminder_id" text PRIMARY KEY NOT NULL,
	"clinic_id" text NOT NULL,
	"title" text NOT NULL,
	"doctor_id" text,
	"doctor_name" text,
	"is_all_day" boolean DEFAULT false NOT NULL,
	"start_date" timestamp with time zone NOT NULL,
	"end_date" timestamp with time zone NOT NULL,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tokens" (
	"token_id" text PRIMARY KEY NOT NULL,
	"clinic_id" text NOT NULL,
	"date_string" text NOT NULL,
	"token_number" bigint NOT NULL,
	"patient_id" text,
	"patient_name" text,
	"appointment_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "labs" (
	"lab_id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"address" text,
	"phone" text,
	"email" text,
	"contact_person" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lab_orders" (
	"order_id" text PRIMARY KEY NOT NULL,
	"lab_id" text NOT NULL,
	"lab_name" text NOT NULL,
	"clinic_id" text NOT NULL,
	"patient_id" text NOT NULL,
	"patient_name" text NOT NULL,
	"visit_id" text,
	"ordered_by_doctor_id" text NOT NULL,
	"ordered_by_doctor_name" text NOT NULL,
	"order_date" timestamp with time zone DEFAULT now() NOT NULL,
	"overall_due_date" timestamp with time zone,
	"work_description" text NOT NULL,
	"work_type" text,
	"work_type_id" text,
	"shade" text,
	"shade_id" text,
	"total_amount" text,
	"amount_paid" text,
	"balance_due" text,
	"payment_status" text DEFAULT 'UNPAID',
	"stages" jsonb DEFAULT '[]'::jsonb,
	"status" "lab_order_status" DEFAULT 'PENDING' NOT NULL,
	"attachment_file_ids" text[] DEFAULT '{}',
	"issues" jsonb DEFAULT '[]'::jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lab_work_types" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lab_stage_templates" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"clinic_id" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lab_shades" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"hex_color" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lab_billing" (
	"order_id" text PRIMARY KEY NOT NULL,
	"stage_costs" jsonb DEFAULT '[]'::jsonb,
	"total_cost" numeric(10, 2) DEFAULT '0',
	"amount_paid" numeric(10, 2) DEFAULT '0',
	"payment_status" text DEFAULT 'UNPAID',
	"clinic_approved" boolean DEFAULT false,
	"clinic_approved_at" timestamp with time zone,
	"clinic_approved_by" text,
	"payment_history" jsonb DEFAULT '[]'::jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notifications" (
	"notif_id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"type" text NOT NULL,
	"title" text NOT NULL,
	"message" text NOT NULL,
	"link" text,
	"clinic_id" text,
	"is_read" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "leaves" (
	"leave_id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"user_name" text NOT NULL,
	"user_role" text NOT NULL,
	"requester_role" text NOT NULL,
	"clinic_id" text NOT NULL,
	"leave_type" "leave_type" NOT NULL,
	"start_date" timestamp with time zone NOT NULL,
	"end_date" timestamp with time zone NOT NULL,
	"total_days" numeric(3, 1) NOT NULL,
	"half_day_slot" "half_day_slot",
	"reason" text,
	"status" "leave_status" DEFAULT 'PENDING' NOT NULL,
	"applied_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reviewed_by" text,
	"reviewed_by_name" text,
	"reviewed_at" timestamp with time zone,
	"review_notes" text
);
--> statement-breakpoint
CREATE TABLE "payroll_entries" (
	"entry_id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"user_name" text NOT NULL,
	"user_role" text NOT NULL,
	"clinic_id" text NOT NULL,
	"date" timestamp with time zone NOT NULL,
	"date_string" text NOT NULL,
	"is_sunday" boolean DEFAULT false NOT NULL,
	"total_day_earning" numeric(10, 2) DEFAULT '0',
	"gd_hours_worked" numeric(5, 2),
	"gd_daily_revenue" numeric(12, 2),
	"gd_daily_earning" numeric(10, 2),
	"gd_daily_target_achieved" boolean DEFAULT false,
	"gd_multiplier" numeric(2, 1) DEFAULT '1',
	"gd_referral_incentive" numeric(10, 2) DEFAULT '0',
	"gd_referral_count" numeric(4, 0) DEFAULT '0',
	"ad_hours_worked" numeric(5, 2),
	"ad_daily_earning" numeric(10, 2),
	"ad_is_deducted" boolean DEFAULT false,
	"ad_sunday_incentives" numeric(10, 2) DEFAULT '0',
	"ad_sunday_tasks_count" numeric(4, 0) DEFAULT '0',
	"rc_hours_worked" numeric(5, 2),
	"rc_daily_earning" numeric(10, 2),
	"rc_overtime_hours" numeric(5, 2) DEFAULT '0',
	"rc_overtime_pay" numeric(10, 2) DEFAULT '0',
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "monthly_payroll" (
	"payroll_id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"user_name" text NOT NULL,
	"user_role" text NOT NULL,
	"clinic_id" text NOT NULL,
	"month" numeric(2, 0) NOT NULL,
	"year" numeric(4, 0) NOT NULL,
	"status" text DEFAULT 'DRAFT' NOT NULL,
	"generated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"generated_by" text NOT NULL,
	"gd_accumulated_salary" numeric(12, 2) DEFAULT '0',
	"gd_sunday_earning" numeric(12, 2) DEFAULT '0',
	"gd_referral_incentives_total" numeric(12, 2) DEFAULT '0',
	"gd_total_monthly_revenue" numeric(14, 2) DEFAULT '0',
	"gd_monthly_target_achieved" boolean DEFAULT false,
	"gd_monthly_target_bonus" numeric(12, 2) DEFAULT '0',
	"gd_total_final_salary" numeric(12, 2) DEFAULT '0',
	"gd_total_days_worked" numeric(4, 0) DEFAULT '0',
	"gd_target_days_count" numeric(4, 0) DEFAULT '0',
	"ad_regular_earning" numeric(12, 2) DEFAULT '0',
	"ad_sunday_earning" numeric(12, 2) DEFAULT '0',
	"ad_weekly_bonuses_total" numeric(12, 2) DEFAULT '0',
	"ad_sunday_task_incentives_total" numeric(12, 2) DEFAULT '0',
	"ad_total_final_salary" numeric(12, 2) DEFAULT '0',
	"ad_total_days_worked" numeric(4, 0) DEFAULT '0',
	"rc_regular_earning" numeric(12, 2) DEFAULT '0',
	"rc_overtime_earning" numeric(12, 2) DEFAULT '0',
	"rc_weekly_bonuses_total" numeric(12, 2) DEFAULT '0',
	"rc_total_final_salary" numeric(12, 2) DEFAULT '0',
	"rc_total_days_worked" numeric(4, 0) DEFAULT '0'
);
--> statement-breakpoint
CREATE TABLE "surgery_types" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "surgery_types_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "sunday_tasks" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"amount" numeric(10, 2) DEFAULT '250' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"description" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text NOT NULL,
	CONSTRAINT "sunday_tasks_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "vendors" (
	"vendor_id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"address" text,
	"phone" text,
	"email" text,
	"contact_person" text,
	"user_id" text,
	"clinic_id" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "inventory_items" (
	"item_id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"category" text NOT NULL,
	"unit" text NOT NULL,
	"quantity_in_stock" bigint DEFAULT 0 NOT NULL,
	"reorder_level" bigint DEFAULT 10,
	"unit_price" numeric(10, 2) DEFAULT '0',
	"clinic_id" text NOT NULL,
	"vendor_id" text,
	"purchase_id" text,
	"last_purchase_price" numeric(10, 2),
	"last_purchase_date" timestamp with time zone,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "inventory_categories" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"unit" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	CONSTRAINT "inventory_categories_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "inventory_consumptions" (
	"consumption_id" text PRIMARY KEY NOT NULL,
	"item_id" text NOT NULL,
	"item_name" text NOT NULL,
	"quantity" bigint NOT NULL,
	"remaining_after" bigint NOT NULL,
	"taken_by" text NOT NULL,
	"taken_by_name" text NOT NULL,
	"clinic_id" text NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "purchase_orders" (
	"order_id" text PRIMARY KEY NOT NULL,
	"po_number" text NOT NULL,
	"vendor_id" text NOT NULL,
	"vendor_name" text NOT NULL,
	"clinic_id" text NOT NULL,
	"order_date" timestamp with time zone DEFAULT now() NOT NULL,
	"expected_delivery_date" timestamp with time zone,
	"delivered_date" timestamp with time zone,
	"status" "po_status" DEFAULT 'PENDING' NOT NULL,
	"line_items" jsonb DEFAULT '[]'::jsonb,
	"returns" jsonb DEFAULT '[]'::jsonb,
	"invoice_file_id" text,
	"total_order_amount" numeric(10, 2) DEFAULT '0',
	"total_return_amount" numeric(10, 2) DEFAULT '0',
	"net_amount" numeric(10, 2) DEFAULT '0',
	"amount_paid" numeric(10, 2) DEFAULT '0',
	"balance_due" numeric(10, 2) DEFAULT '0',
	"payment_status" text DEFAULT 'UNPAID',
	"payment_history" jsonb DEFAULT '[]'::jsonb,
	"notes" text,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "purchases" (
	"purchase_id" text PRIMARY KEY NOT NULL,
	"purchase_number" text NOT NULL,
	"vendor_id" text NOT NULL,
	"vendor_name" text NOT NULL,
	"clinic_id" text NOT NULL,
	"purchase_date" timestamp with time zone DEFAULT now() NOT NULL,
	"invoice_number" text,
	"invoice_file_id" text,
	"line_items" jsonb DEFAULT '[]'::jsonb,
	"total_amount" numeric(12, 2) DEFAULT '0',
	"amount_paid" numeric(12, 2) DEFAULT '0',
	"balance_due" numeric(12, 2) DEFAULT '0',
	"payment_status" text DEFAULT 'UNPAID',
	"notes" text,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "purchase_payments" (
	"payment_id" text PRIMARY KEY NOT NULL,
	"purchase_id" text NOT NULL,
	"vendor_id" text NOT NULL,
	"clinic_id" text NOT NULL,
	"amount" numeric(12, 2) NOT NULL,
	"payment_date" timestamp with time zone DEFAULT now() NOT NULL,
	"mode" text,
	"reference" text,
	"notes" text,
	"recorded_by" text NOT NULL,
	"recorded_by_name" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "patient_payments" (
	"payment_id" text PRIMARY KEY NOT NULL,
	"patient_id" text NOT NULL,
	"patient_name" text NOT NULL,
	"clinic_id" text NOT NULL,
	"amount" numeric(10, 2) NOT NULL,
	"mode" "payment_mode" NOT NULL,
	"date" timestamp with time zone NOT NULL,
	"visit_id" text,
	"notes" text,
	"recorded_by" text NOT NULL,
	"recorded_by_name" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "visits" (
	"visit_id" text PRIMARY KEY NOT NULL,
	"patient_id" text NOT NULL,
	"patient_name" text NOT NULL,
	"clinic_id" text NOT NULL,
	"visit_date" timestamp with time zone NOT NULL,
	"visit_type" "visit_type" DEFAULT 'NEW_PROBLEM',
	"chief_complaint" text,
	"diagnosis" text,
	"treatment_given" text,
	"injection_given" boolean DEFAULT false,
	"doctors_involved" jsonb DEFAULT '[]'::jsonb,
	"dental_chart_entries" jsonb DEFAULT '[]'::jsonb,
	"vital_signs" jsonb,
	"treatment_cost" numeric(10, 2) DEFAULT '0',
	"amount_paid" numeric(10, 2) DEFAULT '0',
	"payment_status" text DEFAULT 'UNPAID',
	"payments" jsonb DEFAULT '[]'::jsonb,
	"file_ids" jsonb DEFAULT '[]'::jsonb,
	"additional_notes" text,
	"next_visit_date" timestamp with time zone,
	"status" "visit_status" DEFAULT 'DRAFT',
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_by" text
);
--> statement-breakpoint
CREATE TABLE "treatment_plans" (
	"plan_id" text PRIMARY KEY NOT NULL,
	"patient_id" text NOT NULL,
	"clinic_id" text NOT NULL,
	"title" text,
	"status" "plan_status" DEFAULT 'DRAFT',
	"procedures" jsonb DEFAULT '[]'::jsonb,
	"total_cost" numeric(10, 2) DEFAULT '0',
	"total_discount" numeric(10, 2) DEFAULT '0',
	"grand_total" numeric(10, 2) DEFAULT '0',
	"notes" text,
	"share_enabled" boolean DEFAULT false,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_by" text
);
--> statement-breakpoint
CREATE TABLE "procedures_catalog" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"default_cost" numeric(10, 2) DEFAULT '0',
	"is_active" boolean DEFAULT true,
	"clinic_id" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "patient_files" (
	"file_id" text PRIMARY KEY NOT NULL,
	"patient_id" text NOT NULL,
	"clinic_id" text NOT NULL,
	"file_name" text NOT NULL,
	"r2_key" text NOT NULL,
	"file_type" text,
	"file_size" text,
	"notes" text,
	"visit_id" text,
	"tags" text[] DEFAULT '{}',
	"uploaded_by" text NOT NULL,
	"uploaded_by_name" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "prescriptions" (
	"prescription_id" text PRIMARY KEY NOT NULL,
	"patient_id" text NOT NULL,
	"patient_name" text NOT NULL,
	"clinic_id" text NOT NULL,
	"date" timestamp with time zone DEFAULT now() NOT NULL,
	"doctor_id" text,
	"doctor_name" text,
	"drugs" jsonb NOT NULL,
	"medicines" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"notes" text,
	"has_digital_signature" boolean DEFAULT false NOT NULL,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "prescription_templates" (
	"template_id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"clinic_id" text NOT NULL,
	"created_by" text NOT NULL,
	"created_by_name" text NOT NULL,
	"medicines" jsonb NOT NULL,
	"notes" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invoices" (
	"invoice_id" text PRIMARY KEY NOT NULL,
	"invoice_number" text NOT NULL,
	"patient_id" text NOT NULL,
	"patient_name" text NOT NULL,
	"clinic_id" text NOT NULL,
	"plan_id" text,
	"visit_id" text,
	"invoice_date" timestamp with time zone DEFAULT now() NOT NULL,
	"procedures" jsonb NOT NULL,
	"subtotal" numeric(12, 2) DEFAULT '0' NOT NULL,
	"total_discount" numeric(12, 2) DEFAULT '0' NOT NULL,
	"grand_total" numeric(12, 2) DEFAULT '0' NOT NULL,
	"amount_paid" numeric(12, 2) DEFAULT '0' NOT NULL,
	"payment_status" "invoice_payment_status" DEFAULT 'UNPAID' NOT NULL,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "invoices_invoice_number_unique" UNIQUE("invoice_number")
);
--> statement-breakpoint
CREATE TABLE "referral_subtypes" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "referral_subtypes_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "invoice_payments" (
	"payment_id" text PRIMARY KEY NOT NULL,
	"invoice_id" text NOT NULL,
	"patient_id" text NOT NULL,
	"amount" numeric(10, 2) NOT NULL,
	"date" timestamp with time zone DEFAULT now() NOT NULL,
	"recorded_by" text NOT NULL,
	"recorded_by_name" text NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "referral_relationships" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "referral_relationships_name_unique" UNIQUE("name")
);
