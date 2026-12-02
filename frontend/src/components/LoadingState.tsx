import Spinner from "./Spinner";

interface LoadingStateArgs {
  label?: string;
}

// Jednostavno stanje učitavanja za kartice i stranice
export default function LoadingState({
  label = "Učitavanje…",
}: LoadingStateArgs) {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-16 text-sm text-slate-600 shadow-sm"
    >
      <Spinner className="text-blue-600" />
      {label}
    </div>
  );
}
