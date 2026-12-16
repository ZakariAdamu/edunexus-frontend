export interface ApiEnvelope<T> {
  status: "success";
  message: string;
  data: T;
}
