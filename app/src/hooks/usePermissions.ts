import { useMemo, useCallback } from 'react';
import { BehaviorSubject, switchMap } from 'rxjs';
import { getPermissions$ } from '@/services';
import { useObservable } from './useObservable';
import type { Permission } from '@/types';

interface UsePermissionsResult {
  permissions: Permission[] | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export const usePermissions = (): UsePermissionsResult => {
  const refresh$ = useMemo(() => new BehaviorSubject<void>(undefined), []);

  const permissions$ = useMemo(
    () => refresh$.pipe(switchMap(() => getPermissions$())),
    [refresh$],
  );

  const { data, loading, error } = useObservable(permissions$);

  const refresh = useCallback(() => {
    refresh$.next();
  }, [refresh$]);

  return { permissions: data, loading, error, refresh };
}
