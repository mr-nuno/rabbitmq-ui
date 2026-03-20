import { useMemo, useCallback } from 'react';
import { BehaviorSubject, switchMap } from 'rxjs';
import { getUsers$ } from '@/services';
import { useObservable } from './useObservable';
import type { User } from '@/types';

interface UseUsersResult {
  users: User[] | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export const useUsers = (): UseUsersResult => {
  const refresh$ = useMemo(() => new BehaviorSubject<void>(undefined), []);

  const users$ = useMemo(
    () => refresh$.pipe(switchMap(() => getUsers$())),
    [refresh$],
  );

  const { data, loading, error } = useObservable(users$);

  const refresh = useCallback(() => {
    refresh$.next();
  }, [refresh$]);

  return { users: data, loading, error, refresh };
}
