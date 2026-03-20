import type { Observable } from 'rxjs';
import type { Exchange, CreateExchangeRequest } from '@/types';
import { get$, put$, delete$ } from './http';

const vhost = encodeURIComponent('/');

export function getExchanges$(): Observable<Exchange[]> {
  return get$<Exchange[]>('/api/exchanges');
}

export function createExchange$(name: string, body: CreateExchangeRequest): Observable<void> {
  return put$<void>(`/api/exchanges/${vhost}/${encodeURIComponent(name)}`, body);
}

export function deleteExchange$(name: string): Observable<void> {
  return delete$<void>(`/api/exchanges/${vhost}/${encodeURIComponent(name)}`);
}
