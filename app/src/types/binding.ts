export interface Binding {
  source: string;
  vhost: string;
  destination: string;
  destination_type: string;
  routing_key: string;
  arguments: Record<string, unknown>;
  properties_key: string;
}

export interface CreateBindingRequest {
  routing_key: string;
  arguments: Record<string, unknown>;
}
