interface ButtonArgs {
  children: React.ReactNode;
}

const baseStyle =
  "inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50 disabled:cursor-not-allowed";

export default function Button({ children }: ButtonArgs) {
  return <button className={`${baseStyle}`}>{children}</button>;
}
