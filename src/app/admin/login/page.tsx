import { login } from "./actions";
import { Button } from "@/components/ui/button";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message: string }>;
}) {
  const { message } = await searchParams;

  return (
    <div className="flex-1 flex flex-col w-full px-8 sm:max-w-md justify-center gap-2">
      <div className="mb-8">
        <h1 className="text-3xl font-serif">Admin Access</h1>
        <p className="text-gray-400 mt-2">Sign in to manage your portfolio.</p>
      </div>

      <form className="animate-in flex-1 flex flex-col w-full justify-center gap-2 text-foreground">
        <label className="text-md" htmlFor="email">
          Email
        </label>
        <input
          className="rounded-md px-4 py-2 bg-inherit border border-white/10 mb-6"
          name="email"
          placeholder="you@example.com"
          required
        />
        <label className="text-md" htmlFor="password">
          Password
        </label>
        <input
          className="rounded-md px-4 py-2 bg-inherit border border-white/10 mb-6"
          type="password"
          name="password"
          placeholder="••••••••"
          required
        />
        <Button formAction={login} className="w-full">
          Sign In
        </Button>
        {message && (
          <p className="mt-4 p-4 bg-red-950/50 text-red-400 text-center text-sm">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
