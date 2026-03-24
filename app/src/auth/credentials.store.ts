import { BehaviorSubject } from 'rxjs';

const STORAGE_KEY = 'rabbitmq-credentials';

export interface Credentials {
  username: string;
  password: string;
}

const load = (): Credentials | null => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw)
  {
    return null;
  }
  return JSON.parse(raw) as Credentials;
};

export const credentials$ = new BehaviorSubject<Credentials | null>(load());

export const setCredentials = (credentials: Credentials): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(credentials));
  credentials$.next(credentials);
};

export const clearCredentials = (): void => {
  localStorage.removeItem(STORAGE_KEY);
  credentials$.next(null);
};

export const getAuthHeader = (): string | null => {
  const creds = credentials$.getValue();
  if (!creds)
  {
    return null;
  }
  return `Basic ${btoa(`${creds.username}:${creds.password}`)}`;
};
