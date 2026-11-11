export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
export type ButtonSize = "md" | "sm";

const baseStyle =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 ease-in-out motion-reduce:transition-none disabled:opacity-50 disabled:cursor-not-allowed";

const variantStyle: Record<ButtonVariant, string> = {
  primary: "bg-blue-600 text-white shadow-xs hover:bg-blue-700",
  secondary:
    "bg-white text-slate-700 shadow-xs ring-1 ring-inset ring-slate-300 hover:bg-slate-50",
  danger:
    "bg-red-600 text-white shadow-xs hover:bg-red-700 focus-visible:outline-red-600",
  ghost: "text-slate-700 hover:bg-slate-100",
};

const sizeStyle: Record<ButtonSize, string> = {
  md: "h-11 px-4 text-sm sm:h-10",
  sm: "h-8 px-2.5 text-[13px]",
};

// Za <Link> koji izgleda kao gumb.
export function buttonStyle(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
) {
  return `${baseStyle} ${variantStyle[variant]} ${sizeStyle[size]}`;
}
