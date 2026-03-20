import type { Observable } from 'rxjs';
import type { Binding, CreateBindingRequest } from '@/types';
import { get$, post$ } from './http';

const vhost = encodeURIComponent('/');

export const getBindingsForExchange$ = (exchange: string): Observable<Binding[]> =>
  get$<Binding[]>(`/api/exchanges/${vhost}/${encodeURIComponent(exchange)}/bindings/source`);

export const createBinding$ = (exchange: string, queue: string, body: CreateBindingRequest): Observable<void> =>
  post$<void>(
    `/api/bindings/${vhost}/e/${encodeURIComponent(exchange)}/q/${encodeURIComponent(queue)}`,
    body,
  );
