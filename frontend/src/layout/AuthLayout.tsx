import Logo from "../assets/logo.svg?react";

interface AuthLayoutArgs {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

// Okvir za prijavu i registraciju (centrirana kartica)
export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: AuthLayoutArgs) {
  return (
    <main className="flex min-h-[calc(100dvh-64px)] items-center justify-center px-4 py-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <Logo className="h-10 w-auto" aria-hidden="true" />
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="text-sm text-slate-600">{subtitle}</p>
        </div>

        {children}

        {footer && (
          <p className="text-center text-sm text-slate-600">{footer}</p>
        )}
      </div>
    </main>
  );
}
