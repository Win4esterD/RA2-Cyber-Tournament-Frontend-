'use client';
import { TfiEmail } from 'react-icons/tfi';
import { Input } from '@/modules/shared/ui/Input/Input';
import { RiLockPasswordLine } from 'react-icons/ri';
import { MainSubmitButton } from '@/modules/shared/ui/MainSubmitButton/MainSubmitButton';
import { useLogInSchema } from '@/modules/auth/schemas/LogInSchema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { LogInType } from '@/modules/auth/schemas/LogInSchema';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { GoogleAuthButton } from '@/modules/shared/ui/GoogleAuthButton/GoogleAuthButton';
import { useLogInMutation } from '@/modules/auth/hooks/useLogInMutation';

export function LogInForm() {
  const LogInSchema = useLogInSchema();
  const { control, handleSubmit, setError } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(LogInSchema),
  });

  const t = useTranslations('Auth.login');

  const { mutate, isPending } = useLogInMutation(setError);

  const onSubmit = (data: LogInType) => {
    mutate(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-md max-w-full bg-[#0d1219] rounded-2xl border border-[#1e2733] p-8 shadow-2xl max-xs:w-full"
    >
      <GoogleAuthButton />
      <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
        <span className="bg-[#0d1219] px-3 text-slate-600">{t('or')}</span>
      </div>
      <div className="mt-4 flex flex-col gap-4">
        <Input
          label={t('email')}
          placeholder="commander@ra2.arena"
          Icon={TfiEmail}
          controllerProps={{ name: 'email', control }}
        />
        <Input
          label={t('password')}
          placeholder="••••••••"
          type="password"
          Icon={RiLockPasswordLine}
          controllerProps={{ name: 'password', control }}
        />
      </div>
      <MainSubmitButton className="mt-5" type="submit" disabled={isPending}>
        {t('logIn')}
      </MainSubmitButton>
      <Link
        href="/forgot-password"
        className="text-xs text-slate-500 hover:text-red-400 transition-colors hover:cursor-pointer inline-block mt-5"
      >
        {t('forgotPasswordLink')}
      </Link>
    </form>
  );
}
