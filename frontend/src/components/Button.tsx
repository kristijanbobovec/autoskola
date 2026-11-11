import Spinner from "./Spinner";
import { buttonStyle } from "./buttonStyle";
import type { ButtonSize, ButtonVariant } from "./buttonStyle";

interface ButtonArgs extends React.ComponentProps<"button"> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  loadingText,
  type = "button",
  disabled,
  className = "",
  ...props
}: ButtonArgs) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`${buttonStyle(variant, size)} ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <Spinner />
          {loadingText ?? children}
        </>
      ) : (
        children
      )}
    </button>
  );
}
