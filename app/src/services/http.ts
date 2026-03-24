import { ajax } from 'rxjs/ajax';
import { map } from 'rxjs/operators';
import type { Observable } from 'rxjs';
import { getAuthHeader } from '@auth/credentials.store';

const buildHeaders = (): Record<string, string> => {
  const auth = getAuthHeader();
  return {
    'Content-Type': 'application/json',
    ...(auth ? { Authorization: auth } : {}),
  };
};

export const get$ = <T>(path: string): Observable<T> =>
  ajax.getJSON<T>(path, buildHeaders());

export const put$ = <T>(path: string, body: unknown): Observable<T> =>
  ajax<T>({ url: path, method: 'PUT', headers: buildHeaders(), body: JSON.stringify(body) }).pipe(
    map((r) => r.response),
  );

export const delete$ = <T>(path: string): Observable<T> =>
  ajax<T>({ url: path, method: 'DELETE', headers: buildHeaders() }).pipe(
    map((r) => r.response),
  );

export const post$ = <T>(path: string, body: unknown): Observable<T> =>
  ajax<T>({ url: path, method: 'POST', headers: buildHeaders(), body: JSON.stringify(body) }).pipe(
    map((r) => r.response),
  );
