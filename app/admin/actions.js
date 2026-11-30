"use server";

import { cookies, headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { allowLogin, bodyLimit, saveConstitution, storageMode } from "@/lib/constitution.mjs";
import { createSession, isAdminConfigured, loginBucket, sessionCookieName, sessionLifetime, verifyPassword, verifySession } from "@/lib/session.mjs";

export async function login(_state, formData) {
  if (!isAdminConfigured()) return { message: "Вход ещё не настроен." };
  if (storageMode() === "missing") return { message: "Хранилище ещё не настроено." };

  const requestHeaders = await headers();
  const client = process.env.VERCEL === "1" ? requestHeaders.get("x-vercel-forwarded-for") ?? "unknown" : "local";
  try {
    if (!(await allowLogin(loginBucket(client)))) return { message: "Слишком много попыток. Повторите вход через 15 минут." };
  } catch {
    return { message: "Вход временно недоступен." };
  }
  if (!verifyPassword(formData.get("password"))) return { message: "Неверный пароль." };

  (await cookies()).set(sessionCookieName, createSession(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.VERCEL === "1" || process.env.NODE_ENV === "production",
    maxAge: sessionLifetime,
    path: "/admin",
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).set(sessionCookieName, "", { maxAge: 0, path: "/admin" });
  redirect("/admin");
}

export async function publishConstitution(state, formData) {
  const token = (await cookies()).get(sessionCookieName)?.value;
  if (!verifySession(token)) return { ...state, status: "error", message: "Сеанс закончился. Войдите заново." };

  const submitted = formData.get("body");
  const body = typeof submitted === "string" ? submitted.replace(/\r\n?/g, "\n") : null;
  const revision = formData.get("revision");
  if (typeof body !== "string" || typeof revision !== "string" || body.length > bodyLimit) {
    return { ...state, status: "error", message: "Текст превышает допустимый объём." };
  }
  try {
    const saved = await saveConstitution(body, revision);
    if (!saved) {
      return { ...state, status: "error", message: "В другом окне уже опубликована новая редакция. Скопируйте свой текст и обновите страницу." };
    }
    revalidatePath("/constitution");
    return { revision: saved.revision, status: "success", message: saved.body ? "Редакция опубликована." : "Текст снят с публикации." };
  } catch {
    return { ...state, status: "error", message: "Сохранить текст не удалось. Текст остался в редакторе." };
  }
}
