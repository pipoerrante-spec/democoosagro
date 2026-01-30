export type DemoUser = {
  name: string;
  rut: string;
};

const STORAGE_KEY = "coosagro_demo_user_v1";

export function getDemoUser(): DemoUser | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<DemoUser>;
    if (!parsed.name || !parsed.rut) return null;
    return { name: String(parsed.name), rut: String(parsed.rut) };
  } catch {
    return null;
  }
}

export function setDemoUser(user: DemoUser) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function clearDemoUser() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

