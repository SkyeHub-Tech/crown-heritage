import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";

import { API_TIMEOUT_MS, HTTP_STATUS, STORAGE_KEYS } from "@/lib/constants";
import { API_ENDPOINTS, ROUTES } from "@/lib/routes";

interface QueuedRequest {
  readonly resolve: (token: string) => void;
  readonly reject: (error: unknown) => void;
}

const getAccessToken = (): string | null => {
  if (typeof window === "undefined") {
    return null;
  }
  return window.sessionStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
};

const setAccessToken = (token: string): void => {
  if (typeof window !== "undefined") {
    window.sessionStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
  }
};

const clearAuthSession = (): void => {
  if (typeof window !== "undefined") {
    window.sessionStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    if (window.location.pathname.startsWith("/portal")) {
      window.location.assign(ROUTES.HOME);
    }
  }
};

export const axiosBase: AxiosInstance = axios.create({
  baseURL: "",
  timeout: API_TIMEOUT_MS,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export const axiosPrivate: AxiosInstance = axios.create({
  baseURL: "",
  timeout: API_TIMEOUT_MS,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

axiosPrivate.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    const token = getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: unknown): Promise<never> => Promise.reject(error),
);

let isRefreshing = false;
let failedQueue: QueuedRequest[] = [];
const retriedConfigs = new WeakSet<InternalAxiosRequestConfig>();

const processFailedQueue = (error: unknown, token: string | null): void => {
  failedQueue.forEach((entry) => {
    if (token) {
      entry.resolve(token);
    } else {
      entry.reject(error);
    }
  });
  failedQueue = [];
};

axiosPrivate.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config;

    if (
      !originalRequest ||
      error.response?.status !== HTTP_STATUS.UNAUTHORIZED ||
      retriedConfigs.has(originalRequest)
    ) {
      return Promise.reject(error);
    }

    retriedConfigs.add(originalRequest);

    if (isRefreshing) {
      return new Promise<string>((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then((refreshedToken) => {
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${refreshedToken}`;
        }
        return axiosPrivate(originalRequest);
      });
    }

    isRefreshing = true;

    try {
      const refreshResponse = await axiosBase.post<{ accessToken: string }>(
        API_ENDPOINTS.AUTH_REFRESH,
      );
      const nextToken = refreshResponse.data.accessToken;
      setAccessToken(nextToken);
      processFailedQueue(null, nextToken);

      if (originalRequest.headers) {
        originalRequest.headers.Authorization = `Bearer ${nextToken}`;
      }
      return await axiosPrivate(originalRequest);
    } catch (refreshError: unknown) {
      processFailedQueue(refreshError, null);
      clearAuthSession();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);
