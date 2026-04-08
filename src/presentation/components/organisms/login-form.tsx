"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/presentation/components/atoms/button";
import { Input } from "@/presentation/components/atoms/input";
import { Notification } from "@/presentation/components/atoms/notification";
import { useAuthLogin } from "@/presentation/hooks/auth/use-auth-login";
import { LoginFormValues, loginSchema } from "@/shared/validators/auth/login-schema";

export function LoginForm() {
  const { errorMessage, isLoading, onLogin } = useAuthLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onLogin)} className="mx-auto flex w-full max-w-md flex-col gap-4">
      <Input
        label="Username"
        placeholder="Enter username"
        error={errors.username?.message}
        {...register("username")}
      />
      <Input
        label="Password"
        type="password"
        placeholder="Your password"
        error={errors.password?.message}
        {...register("password")}
      />

      {errorMessage && <Notification variant="error" message={errorMessage} />}
      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Signing in..." : "Login"}
      </Button>
    </form>
  );
}
