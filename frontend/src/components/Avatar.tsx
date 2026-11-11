interface AvatarArgs {
  firstName: string;
  lastName: string;
  size?: "md" | "lg";
}

const sizeStyle = {
  md: "size-9 text-[13px]",
  lg: "size-10 text-sm",
};

export default function Avatar({
  firstName,
  lastName,
  size = "md",
}: AvatarArgs) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-800 ${sizeStyle[size]}`}
    >
      {firstName.charAt(0)}
      {lastName.charAt(0)}
    </span>
  );
}
