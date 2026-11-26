import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { API_URL } from "@/lib/api";
import { readToken } from "@/lib/session";

export type CurrentUser = {
  id: number;
  email: string;
  role: string;
  studentId: number | null;
};

export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const token = await readToken();
  if (!token) return null;
  const res = await fetch(`${API_URL}/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
});

export async function verifySession(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
