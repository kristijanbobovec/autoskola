import { XMarkIcon } from "@heroicons/react/24/outline";
import Button from "../Button";
import FormField from "../form/FormField";
import Input from "../form/Input";
import Select from "../form/Select";
import type { Instructor } from "../../types/Instructor";
import type { LessonStatus } from "../../types/types";

interface LessonFiltersArgs {
  instructors: Array<Instructor>;
  status?: LessonStatus | "";
  instructorId?: string;
  dateFrom?: string;
  dateTo?: string;
  onStatusChange?: (status: LessonStatus | "") => void;
  onInstructorChange?: (instructorId: string) => void;
  onDateFromChange?: (date: string) => void;
  onDateToChange?: (date: string) => void;
  onClear?: () => void;
}

export default function LessonFilters({
  instructors,
  status,
  instructorId,
  dateFrom,
  dateTo,
  onStatusChange,
  onInstructorChange,
  onDateFromChange,
  onDateToChange,
  onClear,
}: LessonFiltersArgs) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-end lg:gap-4">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:flex lg:flex-1">
        <FormField
          id="lesson-filter-status"
          label="Status"
          className="lg:flex-1"
        >
          <Select
            id="lesson-filter-status"
            value={status}
            onChange={(e) =>
              onStatusChange?.(e.target.value as LessonStatus | "")
            }
          >
            <option value="">Svi statusi</option>
            <option value="scheduled">Zakazano</option>
            <option value="completed">Odrađeno</option>
            <option value="cancelled">Otkazano</option>
          </Select>
        </FormField>

        <FormField
          id="lesson-filter-instructor"
          label="Instruktor"
          className="lg:flex-1"
        >
          <Select
            id="lesson-filter-instructor"
            value={instructorId}
            onChange={(e) => onInstructorChange?.(e.target.value)}
          >
            <option value="">Svi instruktori</option>
            {instructors.map((instructor) => (
              <option key={instructor.id} value={instructor.id}>
                {instructor.firstName} {instructor.lastName}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          id="lesson-filter-from"
          label="Od datuma"
          className="lg:flex-1"
        >
          <Input
            id="lesson-filter-from"
            type="date"
            value={dateFrom}
            onChange={(e) => onDateFromChange?.(e.target.value)}
          />
        </FormField>

        <FormField
          id="lesson-filter-to"
          label="Do datuma"
          className="lg:flex-1"
        >
          <Input
            id="lesson-filter-to"
            type="date"
            value={dateTo}
            onChange={(e) => onDateToChange?.(e.target.value)}
          />
        </FormField>
      </div>

      <Button variant="ghost" onClick={onClear}>
        <XMarkIcon className="size-4" aria-hidden="true" />
        Očisti filtre
      </Button>
    </div>
  );
}
