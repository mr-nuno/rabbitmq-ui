import type { Observable } from 'rxjs';
import type { Queue, CreateQueueRequest } from '@/types';
import { get$, put$, delete$ } from './http';

const vhost = encodeURIComponent('/');

export const getQueues$ = (): Observable<Queue[]> =>
  get$<Queue[]>('/api/queues');

export const createQueue$ = (name: string, body: CreateQueueRequest): Observable<void> =>
  put$<void>(`/api/queues/${vhost}/${encodeURIComponent(name)}`, body);

export const deleteQueue$ = (name: string): Observable<void> =>
  delete$<void>(`/api/queues/${vhost}/${encodeURIComponent(name)}`);
