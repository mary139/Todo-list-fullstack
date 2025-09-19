import type { AxiosRequestConfig, AxiosResponse } from 'axios';
import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Centralized response error handling - normalize errors thrown to Error with optional status/data
interface ApiError extends Error {
  status?: number;
  data?: unknown;
}

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error && error.response) {
      const message =
        error.response.data?.message ||
        error.response.statusText ||
        'Request failed';
      const err: ApiError = new Error(message);
      err.status = error.response.status;
      err.data = error.response.data;
      return Promise.reject(err);
    }

    if (error && error.request) {
      return Promise.reject(new Error('Network error'));
    }

    return Promise.reject(error);
  }
);

export async function apiGet<T = unknown>(
  url: string,
  config?: AxiosRequestConfig
) {
  const res = await client.get<T>(url, config);
  return res.data;
}

export type RequestData = unknown;

export async function apiPost<T = unknown>(
  url: string,
  data?: RequestData,
  config?: AxiosRequestConfig
) {
  const res = await client.post<T, AxiosResponse<T>, RequestData>(
    url,
    data,
    config
  );
  return res.data;
}

export async function apiPut<T = unknown>(
  url: string,
  data?: RequestData,
  config?: AxiosRequestConfig
) {
  const res = await client.put<T, AxiosResponse<T>, RequestData>(
    url,
    data,
    config
  );
  return res.data;
}

export async function apiDelete<T = unknown>(
  url: string,
  config?: AxiosRequestConfig
) {
  const res = await client.delete<T>(url, config);
  return res.data;
}

export default client;
