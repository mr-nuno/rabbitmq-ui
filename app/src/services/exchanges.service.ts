import type { Observable } from 'rxjs';
import type { Exchange, CreateExchangeRequest } from '@/types';
import { get$, put$, delete$ } from './http';

const vhost = encodeURIComponent('/');

export const getExchanges$ = (): Observable<Exchange[]> =>
  get$<Exchange[]>('/api/exchanges');

export const createExchange$ = (name: string, body: CreateExchangeRequest): Observable<void> =>
  put$<void>(`/api/exchanges/${vhost}/${encodeURIComponent(name)}`, body);

export const deleteExchange$ = (name: string): Observable<void> =>
  delete$<void>(`/api/exchanges/${vhost}/${encodeURIComponent(name)}`);
