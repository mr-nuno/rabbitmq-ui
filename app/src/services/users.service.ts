import type { Observable } from 'rxjs';
import type { User, CreateUserRequest } from '@/types';
import { get$, put$, delete$ } from './http';

export const getUsers$ = (): Observable<User[]> =>
  get$<User[]>('/api/users');

export const createUser$ = (name: string, body: CreateUserRequest): Observable<void> =>
  put$<void>(`/api/users/${encodeURIComponent(name)}`, body);

export const deleteUser$ = (name: string): Observable<void> =>
  delete$<void>(`/api/users/${encodeURIComponent(name)}`);
