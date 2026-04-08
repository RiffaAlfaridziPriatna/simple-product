"use client";

import { AuthenticateUserUseCase } from "@/application/use-cases/auth/authenticate-user";
import { FakeAuthRepository } from "@/infrastructure/repositories/auth/fake-auth-repository";
import { appRoutes } from "@/shared/constants/routes";
import { LoginFormValues } from "@/shared/validators/auth/login-schema";
import { useAuthStore } from "@/store/auth-store";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function useAuthLogin() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const onLogin = async (values: LoginFormValues) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const authUseCase = new AuthenticateUserUseCase(new FakeAuthRepository());
      const loginResult = await authUseCase.execute(values);

      setSession(loginResult.accessToken, loginResult.refreshToken);
      document.cookie = `auth_token=${loginResult.accessToken}; path=/; max-age=86400; SameSite=Lax`;
      router.push(appRoutes.products);
      router.refresh();
    } catch {
      setErrorMessage("Login failed. Check your username/email and password.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    errorMessage,
    onLogin,
  };
}
