import { useState, useEffect, useMemo } from 'react';
import { map, startWith, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import type { Observable } from 'rxjs';

export interface ObservableState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

const LOADING: ObservableState<never> = { data: null, loading: true, error: null };

export const useObservable = <T>(source$: Observable<T>): ObservableState<T> => {
  const [state, setState] = useState<ObservableState<T>>(LOADING);

  const wrapped$ = useMemo(
    () =>
      source$.pipe(
        map((data): ObservableState<T> => ({ data, loading: false, error: null })),
        startWith(LOADING as ObservableState<T>),
        catchError((err: unknown): Observable<ObservableState<T>> => {
          const message = err instanceof Error ? err.message : 'An error occurred';
          return of({ data: null, loading: false, error: message });
        }),
      ),
    [source$],
  );

  useEffect(() => {
    const subscription = wrapped$.subscribe(setState);
    return () => subscription.unsubscribe();
  }, [wrapped$]);

  return state;
}
