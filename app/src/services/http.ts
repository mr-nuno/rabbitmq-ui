import { ajax } from 'rxjs/ajax';
import { map } from 'rxjs/operators';
import type { Observable } from 'rxjs';

const user = import.meta.env.VITE_RABBITMQ_USER as string;
const pass = import.meta.env.VITE_RABBITMQ_PASS as string;
const token = btoa(`${user}:${pass}`);

const headers = {
  Authorization: `Basic ${token}`,
  'Content-Type': 'application/json',
};

export function get$<T>(path: string): Observable<T> {
  return ajax.getJSON<T>(path, headers);
}

export function put$<T>(path: string, body: unknown): Observable<T> {
  return ajax<T>({ url: path, method: 'PUT', headers, body: JSON.stringify(body) }).pipe(
    map((r) => r.response),
  );
}

export function delete$<T>(path: string): Observable<T> {
  return ajax<T>({ url: path, method: 'DELETE', headers }).pipe(
    map((r) => r.response),
  );
}

export function post$<T>(path: string, body: unknown): Observable<T> {
  return ajax<T>({ url: path, method: 'POST', headers, body: JSON.stringify(body) }).pipe(
    map((r) => r.response),
  );
}
