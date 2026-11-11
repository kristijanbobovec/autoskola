import { NavLink } from "react-router";

const baseStyle =
  "rounded-lg transition-colors duration-200 ease-in-out motion-reduce:transition-none";
const variantStyle = {
  desktop: "px-3 py-2 text-sm",
  mobile: "flex min-h-11 items-center px-3 text-base",
};
const inactiveStyle =
  "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900";
const activeStyle = "bg-blue-50 font-semibold text-blue-700 hover:bg-blue-100";

interface NavigationLinkArgs {
  children: string;
  to: string;
  variant?: "desktop" | "mobile";
  onClick?: () => void;
}

export default function NavigationLink({
  children,
  to,
  variant = "desktop",
  onClick,
}: NavigationLinkArgs) {
  return (
    <li>
      <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
          `${baseStyle} ${variantStyle[variant]} ${isActive ? activeStyle : inactiveStyle}`
        }
      >
        {children}
      </NavLink>
    </li>
  );
}
