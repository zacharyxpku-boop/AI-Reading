import type { Industry } from "../domain/types";

export type ValidationResult = {
  ok: boolean;
  errors: Record<string, string>;
};

export type ActivityRegistrationInput = {
  name: string;
  phone: string;
  industry: Industry;
  businessName: string;
  city: string;
};

export type CourseLeadInput = {
  name: string;
  phone: string;
  businessName: string;
  note: string;
};

export type ConversionInput = {
  leadId: string;
  amount: number;
};

export type OrganizerApplicationInput = {
  note: string;
};

export function validateActivityRegistration(input: ActivityRegistrationInput): ValidationResult {
  return collectErrors({
    name: required(input.name, "请填写姓名"),
    phone: phone(input.phone),
    businessName: required(input.businessName, "请填写门店或酒店名称"),
    city: required(input.city, "请填写城市"),
  });
}

export function validateCourseLead(input: CourseLeadInput): ValidationResult {
  return collectErrors({
    name: required(input.name, "请填写姓名"),
    phone: phone(input.phone),
    businessName: required(input.businessName, "请填写门店或酒店名称"),
    note: input.note.trim().length > 200 ? "备注不能超过 200 字" : "",
  });
}

export function validateConversion(input: ConversionInput): ValidationResult {
  return collectErrors({
    leadId: required(input.leadId, "请选择课程意向"),
    amount: input.amount > 0 ? "" : "成交金额必须大于 0",
  });
}

export function validateOrganizerApplication(input: OrganizerApplicationInput): ValidationResult {
  return collectErrors({
    note: input.note.trim().length >= 10 ? "" : "申请说明至少 10 个字",
  });
}

function required(value: string, message: string) {
  return value.trim() ? "" : message;
}

function phone(value: string) {
  return /^1\d{10}$/.test(value.trim()) ? "" : "请填写 11 位手机号";
}

function collectErrors(errors: Record<string, string>): ValidationResult {
  const cleaned = Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
  return { ok: Object.keys(cleaned).length === 0, errors: cleaned };
}

