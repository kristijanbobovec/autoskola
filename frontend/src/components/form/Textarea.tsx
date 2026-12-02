const textareaStyle =
  "block min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 shadow-xs placeholder:text-slate-500 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none aria-invalid:border-red-600 aria-invalid:focus:ring-red-600 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 sm:text-sm";

export default function Textarea({
  className = "",
  ...props
}: React.ComponentProps<"textarea">) {
  return <textarea className={`${textareaStyle} ${className}`} {...props} />;
}
