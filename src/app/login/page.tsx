import { LoginForm } from "@/presentation/components/organisms/login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full flex-1 items-center justify-center px-4 py-10">
      <section className="w-full max-w-[360px]">
        <h1 className="mb-6 text-center text-2xl font-bold">Login</h1>
        <LoginForm />
      </section>
    </main>
  );
}
