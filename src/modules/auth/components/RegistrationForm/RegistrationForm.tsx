'use client';
import { Input } from '@/modules/shared/ui/Input/Input';
import { MainSubmitButton } from '@/modules/shared/ui/MainSubmitButton/MainSubmitButton';
import { TfiEmail } from 'react-icons/tfi';
import { RiLockPasswordLine } from 'react-icons/ri';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRegistrationSchema } from '@/modules/auth/schemas/RegistrationSchema';
import type { RegistrationType } from '@/modules/auth/schemas/RegistrationSchema';
import { useTranslations } from 'next-intl';
import { GoogleAuthButton } from '@/modules/shared/ui/GoogleAuthButton/GoogleAuthButton';
import { LuUser } from 'react-icons/lu';
import { useRegistrationMutation } from '@/modules/auth/hooks/useRegistrationMutation';

export function RegistrationForm() {
  const registrationSchema = useRegistrationSchema();
  const { control, handleSubmit, setError } = useForm({
    defaultValues: {
      email: '',
      name: '',
      password: '',
      repeatPassword: '',
    },
    resolver: zodResolver(registrationSchema),
  });

  const t = useTranslations('Auth.register');

  const { mutate, isPending } = useRegistrationMutation(setError);

  const onSubmit = (data: RegistrationType) => {
    const { email, password, name } = data;
    mutate({ email, name, password });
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
          label={t('nickname')}
          placeholder={t('yourNickName')}
          Icon={LuUser}
          controllerProps={{ name: 'name', control }}
        />
        <Input
          label={t('password')}
          placeholder="••••••••"
          type="password"
          Icon={RiLockPasswordLine}
          controllerProps={{ name: 'password', control }}
        />
        <Input
          label={t('repeatPassword')}
          placeholder="••••••••"
          type="password"
          Icon={RiLockPasswordLine}
          controllerProps={{ name: 'repeatPassword', control }}
        />
      </div>
      <MainSubmitButton className="mt-5" type="submit" disabled={isPending}>
        {t('register')}
      </MainSubmitButton>
    </form>
  );
}
