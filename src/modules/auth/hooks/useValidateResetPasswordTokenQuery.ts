import { useQuery } from '@tanstack/react-query';
import { authService } from '@/modules/auth/services/authService';
import { authQueryKeys } from '@/modules/auth/consts';
import type { ErrorResponseType } from '@/modules/shared/global_types/ErrorResponseType';

export function useValidateResetPasswordTokenQuery(token: string | null) {
  const query = useQuery<{ is_valid: boolean } | null | ErrorResponseType>({
    queryKey: authQueryKeys.validateResetToken(token),
    queryFn: async () => {
      if (token) {
        const response = await authService.validateResetPasswordToken(token);
        return response;
      }
      return null;
    },
    enabled: Boolean(token),
  });

  return query;
}
