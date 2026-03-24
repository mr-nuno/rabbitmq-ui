import { ajax } from 'rxjs/ajax';
import type { Observable } from 'rxjs';

export interface WhoAmI {
  name: string;
  tags: string;
}

export const whoAmI$ = (username: string, password: string): Observable<WhoAmI> =>
  ajax.getJSON<WhoAmI>('/api/whoami', {
    'Content-Type': 'application/json',
    Authorization: `Basic ${btoa(`${username}:${password}`)}`,
  });
