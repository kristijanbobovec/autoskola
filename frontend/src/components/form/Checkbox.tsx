interface CheckboxArgs extends React.ComponentProps<"input"> {
  label: string;
}

export default function Checkbox({ label, ...props }: CheckboxArgs) {
  return (
    <label className="flex w-fit cursor-pointer items-center gap-3 text-sm text-slate-800">
      <input
        type="checkbox"
        className="size-4 rounded border-slate-300 accent-blue-600"
        {...props}
      />
      {label}
    </label>
  );
}
