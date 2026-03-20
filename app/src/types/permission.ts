export interface Permission {
  user: string;
  vhost: string;
  configure: string;
  write: string;
  read: string;
}

export interface CreatePermissionRequest {
  configure: string;
  write: string;
  read: string;
}
