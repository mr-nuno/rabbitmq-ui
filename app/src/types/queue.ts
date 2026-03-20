export interface Queue {
  name: string;
  vhost: string;
  durable: boolean;
  auto_delete: boolean;
  state: string;
  messages: number;
  consumers: number;
  messages_ready: number;
  messages_unacknowledged: number;
}

export interface CreateQueueRequest {
  durable: boolean;
  auto_delete: boolean;
  arguments: Record<string, unknown>;
}
