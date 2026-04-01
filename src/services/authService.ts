import type { User } from "../types/doubt";

const BASE_URL = "https://69ca8f95ba5984c44bf36d5e.mockapi.io/users";

export async function getUserByEmail(email: string): Promise<User | null> {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Erro ao buscar usuário");
  const users: User[] = await response.json();
  const found = users.find((u) => u.email === email);
  return found ?? null;
}

export async function registerUser(
  email: string,
  password: string,
): Promise<User> {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) throw new Error("Erro ao cadastrar usuário");
  return response.json();
}
