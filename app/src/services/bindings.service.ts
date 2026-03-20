import type { Observable } from 'rxjs';
import type { Binding, CreateBindingRequest } from '@/types';
import { get$, post$ } from './http';

const vhost = encodeURIComponent('/');

export function getBindingsForExchange$(exchange: string): Observable<Binding[]> {
  return get$<Binding[]>(`/api/exchanges/${vhost}/${encodeURIComponent(exchange)}/bindings/source`);
}

export function createBinding$(exchange: string, queue: string, body: CreateBindingRequest): Observable<void> {
  return post$<void>(
    `/api/bindings/${vhost}/e/${encodeURIComponent(exchange)}/q/${encodeURIComponent(queue)}`,
    body,
  );
}
