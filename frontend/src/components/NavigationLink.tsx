import { NavLink } from "react-router";

const baseStyle =
  "px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ease-in-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const inactiveStyle = "text-slate-600 hover:bg-slate-100 hover:text-slate-900";
const activeStyle = "bg-blue-50 text-blue-700";

interface NavigationLinkArgs {
  children: string;
  to: string;
}

export default function NavigationLink({ children, to }: NavigationLinkArgs) {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
        }
      >
        {children}
      </NavLink>
    </li>
  );
}
