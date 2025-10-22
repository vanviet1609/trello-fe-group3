import { z } from "zod";

export const authSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu ít nhất 6 ký tự"),
});

export const registerSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu ít nhất 6 ký tự"),
  username: z.string().min(2, "Tên người dùng ít nhất 2 ký tự"),
});

export const listSchema = z.object({
  name: z.string().min(1, "Tên danh sách không được để trống"),
});

export const cardSchema = z.object({
  title: z.string().min(1, "Tiêu đề thẻ không được để trống"),
  description: z.string().optional(),
});

export const boardSchema = z.object({
  name: z.string().min(1, "Tên bảng không được để trống"),
});
