"use server";

import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (email === "admin@example.com" && password === "123456") {
    redirect("/dashboard");
  }

  // Throw error instead of returning an object
  throw new Error("Invalid email or password");
}
