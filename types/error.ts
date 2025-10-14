export interface ApiError {
  data?: {
    message?: string;
    detail?: string;
  };
  message?: string;
  status?: number;
}

export interface RTKQueryError {
  data?: {
    message?: string;
    detail?: string;
  };
  message?: string;
  status?: number;
}
