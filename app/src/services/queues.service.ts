import type { Observable } from 'rxjs';
import type { Queue, CreateQueueRequest } from '@/types';
import { get$, put$, delete$ } from './http';

const vhost = encodeURIComponent('/');

export function getQueues$(): Observable<Queue[]> {
  return get$<Queue[]>('/api/queues');
}

export function createQueue$(name: string, body: CreateQueueRequest): Observable<void> {
  return put$<void>(`/api/queues/${vhost}/${encodeURIComponent(name)}`, body);
}

export function deleteQueue$(name: string): Observable<void> {
  return delete$<void>(`/api/queues/${vhost}/${encodeURIComponent(name)}`);
}
