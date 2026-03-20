import { useMemo, useCallback } from 'react';
import { BehaviorSubject, switchMap } from 'rxjs';
import { getExchanges$ } from '@/services';
import { useObservable } from './useObservable';
import type { Exchange } from '@/types';

interface UseExchangesResult {
  exchanges: Exchange[] | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export const useExchanges = (): UseExchangesResult => {
  const refresh$ = useMemo(() => new BehaviorSubject<void>(undefined), []);

  const exchanges$ = useMemo(
    () => refresh$.pipe(switchMap(() => getExchanges$())),
    [refresh$],
  );

  const { data, loading, error } = useObservable(exchanges$);

  const refresh = useCallback(() => {
    refresh$.next();
  }, [refresh$]);

  return { exchanges: data, loading, error, refresh };
}
