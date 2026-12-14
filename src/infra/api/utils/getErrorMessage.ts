import tt from '@/i18n/utils/translateText.ts';
import { API_ERROR_MESSAGE_KEYS, EApiErrorCode, EErrorEvents } from '@/infra/api/constants.ts';
import type { TApiError } from '@/infra/api/types.ts';

export const getErrorMessage = ({ errorCode, errorEvent }: TApiError): string => {
  if (errorEvent === EErrorEvents.networkError) return tt('apiErrors.network');

  const messageKey = errorCode ? API_ERROR_MESSAGE_KEYS[errorCode as EApiErrorCode] : null;

  if (messageKey) return tt(messageKey);
  return tt('apiErrors.unknown');
};
