import type { AxiosError } from 'axios';
import { EErrorEvents, httpMethods } from '@/infra/api/constants.ts';

export type THttpMethod = typeof httpMethods[keyof typeof httpMethods];

export type TRequestOptions = {
  method: THttpMethod,
  endpoint: string,
  params?: Record<string, unknown>,
  payload?: unknown,
  // для публичных эндпоинтов (регистрация, вход): токен не подставляется, 401 не разлогинивает
  withoutAuth?: boolean,
};

export type TReachedResponse<T> = {
  data: T,
  status: number,
};

// тело ошибки бэкенда: errorCode есть у ошибок, которые нужно показать пользователю
export type TApiErrorBody = {
  message?: string | string[],
  errorCode?: string,
  statusCode?: number,
};

export type TApiError = {
  error: AxiosError<TApiErrorBody>,
  errorEvent: EErrorEvents,
  status: number | null,
  errorCode: string | null,
};
