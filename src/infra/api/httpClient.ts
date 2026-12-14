import axios, { AxiosError } from 'axios';
import { EErrorEvents, REQUEST_TIMEOUT_MS, TOKEN_STORAGE_KEY } from '@/infra/api/constants.ts';
import type { TApiError, TApiErrorBody, TReachedResponse, TRequestOptions } from '@/infra/api/types.ts';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

const getErrorEventByStatus = (status: number | null): EErrorEvents => {
  if (status === null) return EErrorEvents.networkError;
  if (status === 401) return EErrorEvents.authenticationFailed;
  if (status >= 500) return EErrorEvents.serverError;

  return EErrorEvents.applicationError;
};

const toApiError = (error: AxiosError<TApiErrorBody>): TApiError => {
  const status = error.response?.status ?? null;

  return {
    error,
    errorEvent: getErrorEventByStatus(status),
    status,
    errorCode: error.response?.data?.errorCode ?? null,
  };
};

// отправляет запрос; при ошибке отклоняет промис объектом TApiError
export const makeRequest = async <T>(request: TRequestOptions): Promise<TReachedResponse<T>> => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  const headers: Record<string, string> = {};

  if (token && !request.withoutAuth) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await axiosInstance.request<T>({
      method: request.method,
      url: request.endpoint,
      params: request.params,
      data: request.payload,
      headers,
    });

    return {
      data: response.data,
      status: response.status,
    };
  } catch (error) {
    throw toApiError(error as AxiosError<TApiErrorBody>);
  }
};
