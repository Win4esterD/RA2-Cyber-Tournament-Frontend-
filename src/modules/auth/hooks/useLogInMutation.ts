import type { LogInType } from '@/modules/auth/schemas/LogInSchema';
import { authService } from '@/modules/auth/services/authService';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import { authQueryKeys } from '@/modules/auth/consts';
import { tokenName, tokenStoragePeriod } from '@/modules/auth/consts';
import Cookies from 'js-cookie';
import { useAuthStore } from '@/modules/auth/AuthStore';
import { useRouter } from '@/i18n/navigation';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';
import { useErrorStore } from '@/modules/shared/stores/ErrorStore';
import type { UseFormSetError } from 'react-hook-form';
import { useTranslations } from 'next-intl';

export function useLogInMutation(
  setError: UseFormSetError<{
    email: string;
    password: string;
  }>,
) {
  const queryClient = useQueryClient();
  const setAuth = useAuthStore((state) => state.setAuth);
  const setGlobalError = useErrorStore((state) => state.setError);
  const router = useRouter();
  const errorDict = useTranslations('errors');

  const mutation = useMutation({
    mutationFn: async (credentials: LogInType) => {
      const loginResponse = await authService.logIn(credentials);

      return loginResponse.data;
    },
    onSuccess: (data) => {
      const token = data.access_token;
      queryClient.setQueryData(authQueryKeys.user, data);
      Cookies.set(tokenName, token, {
        sameSite: 'lax',
        expires: tokenStoragePeriod,
        secure: process.env.NODE_ENV === 'production',
      });
      setAuth(token);
      router.push('/');
    },
    onError: (error: ErrorResponseType) => {
      if (error.message === "The user wasn't found") {
        setError('email', {
          type: 'server',
          message: errorDict('userNotFound'),
        });
      } else if (error.message === 'Invalid password') {
        setError('password', {
          type: 'server',
          message: errorDict('invalidPassword'),
        });
      } else {
        setGlobalError(error);
      }
    },
  });

  return mutation;
}
