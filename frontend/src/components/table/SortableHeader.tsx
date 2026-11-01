import { ChevronUpDownIcon } from "@heroicons/react/24/solid";

interface SortableHeaderArgs {
  children: string;
}

export default function SortableHeader({ children }: SortableHeaderArgs) {
  return (
    <th>
      <div className="flex font-semibold text-xs tracking-wider items-center uppercase gap-1 p-2">
        {children}
        <span>
          <ChevronUpDownIcon width={16} />
        </span>
      </div>
    </th>
  );
}
