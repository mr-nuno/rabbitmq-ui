import type { Observable } from 'rxjs';
import type { Permission, CreatePermissionRequest } from '@/types';
import { get$, put$, delete$ } from './http';

export const getPermissions$ = (): Observable<Permission[]> =>
  get$<Permission[]>('/api/permissions');

export const createPermission$ = (vhost: string, user: string, body: CreatePermissionRequest): Observable<void> =>
  put$<void>(`/api/permissions/${encodeURIComponent(vhost)}/${encodeURIComponent(user)}`, body);

export const deletePermission$ = (vhost: string, user: string): Observable<void> =>
  delete$<void>(`/api/permissions/${encodeURIComponent(vhost)}/${encodeURIComponent(user)}`);
