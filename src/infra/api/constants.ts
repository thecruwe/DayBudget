export const httpMethods = {
  GET: 'get',
  POST: 'post',
  PUT: 'put',
  PATCH: 'patch',
  DELETE: 'delete',
} as const;

// ключ, под которым токен лежит в localStorage (его же читает guard в router)
export const TOKEN_STORAGE_KEY = 'token';

// Render на бесплатном тарифе засыпает: первый запрос после простоя может идти до минуты
export const REQUEST_TIMEOUT_MS = 60000;

export enum EErrorEvents {
  // ошибка, которую понимает пользователь: неверный пароль, email занят, поля не прошли проверку
  applicationError = 'applicationError',
  // токена нет, он кривой или истёк
  authenticationFailed = 'authenticationFailed',
  // сервер ответил 5xx
  serverError = 'serverError',
  // ответа нет: сервер не запущен, нет сети или вышел таймаут
  networkError = 'networkError',
}

export enum EApiErrorCode {
  emailTaken = 'email_taken',
  invalidCredentials = 'invalid_credentials',
  tooManyRequests = 'too_many_requests',
  wrongPassword = 'wrong_password',
  budgetNotFound = 'budget_not_found',
}

export const API_ERROR_MESSAGE_KEYS: Record<EApiErrorCode, string> = {
  [EApiErrorCode.emailTaken]: 'apiErrors.emailTaken',
  [EApiErrorCode.invalidCredentials]: 'apiErrors.invalidCredentials',
  [EApiErrorCode.tooManyRequests]: 'apiErrors.tooManyRequests',
  [EApiErrorCode.wrongPassword]: 'apiErrors.wrongPassword',
  [EApiErrorCode.budgetNotFound]: 'apiErrors.budgetNotFound',
};
