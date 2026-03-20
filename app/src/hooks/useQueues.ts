import { useMemo, useCallback } from 'react';
import { BehaviorSubject, switchMap } from 'rxjs';
import { getQueues$ } from '@/services';
import { useObservable } from './useObservable';
import type { Queue } from '@/types';

interface UseQueuesResult {
  queues: Queue[] | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export const useQueues = (): UseQueuesResult => {
  const refresh$ = useMemo(() => new BehaviorSubject<void>(undefined), []);

  const queues$ = useMemo(
    () => refresh$.pipe(switchMap(() => getQueues$())),
    [refresh$],
  );

  const { data, loading, error } = useObservable(queues$);

  const refresh = useCallback(() => {
    refresh$.next();
  }, [refresh$]);

  return { queues: data, loading, error, refresh };
}
