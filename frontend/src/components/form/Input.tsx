interface InputArgs extends React.ComponentProps<"input"> {
  icon?: React.ComponentType<React.ComponentProps<"svg">>;
}

export const fieldStyle =
  "block h-11 w-full rounded-lg border border-slate-300 bg-white text-base text-slate-900 shadow-xs placeholder:text-slate-500 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none aria-invalid:border-red-600 aria-invalid:focus:ring-red-600 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 sm:h-10 sm:text-sm";

export default function Input({
  icon: Icon,
  className = "",
  ...props
}: InputArgs) {
  return (
    <div className="relative">
      {Icon && (
        <Icon
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-500"
          aria-hidden="true"
        />
      )}
      <input
        className={`${fieldStyle} ${Icon ? "pr-3 pl-9" : "px-3"} ${className}`}
        {...props}
      />
    </div>
  );
}
