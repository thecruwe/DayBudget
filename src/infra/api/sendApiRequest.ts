import router from '@/router';
import { useAuthStore } from '@/stores/modules/auth';
import { makeRequest } from '@/infra/api/httpClient.ts';
import { EErrorEvents } from '@/infra/api/constants.ts';
import type { TApiError, TReachedResponse, TRequestOptions } from '@/infra/api/types.ts';

// через эту функцию идут все запросы из services
export const sendApiRequest = async <T>(request: TRequestOptions): Promise<TReachedResponse<T>> => {
  try {
    return await makeRequest<T>(request);
  } catch (error) {
    const apiError = error as TApiError;

    // токен протух или неверный: выходим и ведём на вход.
    // Публичные эндпоинты пропускаем: у /auth/login 401 значит «неверный пароль»
    if (apiError.errorEvent === EErrorEvents.authenticationFailed && !request.withoutAuth) {
      useAuthStore().logout();
      await router.push({ name: 'Login' });
    }

    throw apiError;
  }
};
