export interface User {
  username: string;
  role: 'recruiter' | 'hiring-manager';
}

const STORAGE_KEY = 'recruiting_user';

export function login(username: string, password: string, role: 'recruiter' | 'hiring-manager'): User {
  // For MVP, accept any non-empty username/password
  if (!username.trim() || !password.trim()) {
    throw new Error('Username and password are required');
  }

  const user: User = { username, role };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getUser(): User | null {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  
  try {
    return JSON.parse(stored) as User;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getUser() !== null;
}

export function hasRole(role: 'recruiter' | 'hiring-manager'): boolean {
  const user = getUser();
  return user?.role === role;
}