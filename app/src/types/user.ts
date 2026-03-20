export interface User {
  name: string;
  tags: string[];
  password_hash: string;
  hashing_algorithm: string;
}

export interface CreateUserRequest {
  password: string;
  tags: string;
}
