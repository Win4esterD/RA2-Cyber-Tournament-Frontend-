import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { RegistrationType } from '@/modules/auth/schemas/RegistrationSchema';
import { authService } from '@/modules/auth/services/authService';
import { useAuthStore } from '@/modules/auth/AuthStore';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import Cookies from 'js-cookie';
import { tokenName, tokenStoragePeriod } from '@/modules/auth/consts';
import { authQueryKeys } from '@/modules/auth/consts';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import type { UseFormSetError } from 'react-hook-form';

export function useRegistrationMutation(
  setError: UseFormSetError<{
    email: string;
    name: string;
    password: string;
    repeatPassword: string;
  }>,
) {
  const setAuth = useAuthStore((state) => state.setAuth);
  const queryClient = useQueryClient();
  const setGlobalError = useErrorStore((state) => state.setError);
  const errorDict = useTranslations('errors');
  const { push } = useRouter();

  const mutation = useMutation({
    async mutationFn({
      email,
      password,
      name,
    }: Omit<RegistrationType, 'repeatPassword'>) {
      const registrationResponse = await authService.register({ email, password, name });
      return registrationResponse;
    },
    onSuccess({ data }) {
      const token = data.access_token;
      Cookies.set(tokenName, token, {
        sameSite: 'lax',
        expires: tokenStoragePeriod,
        secure: process.env.NODE_ENV === 'production',
      });
      queryClient.setQueryData(authQueryKeys.user, data);
      setAuth(token);
      push('/');
    },
    onError(error: ErrorResponseType) {
      if (error.message === 'User exists') {
        setError('email', {
          type: 'server',
          message: errorDict('userExists'),
        });
      } else if (error.message === 'Password must be at least 8 characters long') {
        setError('password', {
          type: 'server',
          message: errorDict('passwordTooShort', { min: 8 }),
        });
      } else {
        setGlobalError(error);
      }
    },
  });

  return mutation;
}
