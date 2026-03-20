import { useMemo, useCallback } from 'react';
import { BehaviorSubject, switchMap } from 'rxjs';
import { getBindingsForExchange$ } from '@/services';
import { useObservable } from './useObservable';
import type { Binding } from '@/types';

interface UseBindingsResult {
  bindings: Binding[] | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export const useBindings = (exchange: string): UseBindingsResult => {
  const refresh$ = useMemo(() => new BehaviorSubject<void>(undefined), []);

  const bindings$ = useMemo(
    () => refresh$.pipe(switchMap(() => getBindingsForExchange$(exchange))),
    [refresh$, exchange],
  );

  const { data, loading, error } = useObservable(bindings$);

  const refresh = useCallback(() => {
    refresh$.next();
  }, [refresh$]);

  return { bindings: data, loading, error, refresh };
}
