import { Button } from "@/presentation/components/atoms/button";

interface Props {
  currentPage: number;
  totalPages: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPreviousPage,
  onNextPage,
}: Props) {
  return (
    <div className="flex items-center gap-3">
      <Button onClick={onPreviousPage} disabled={currentPage <= 1}>
        Previous
      </Button>
      <span className="text-sm text-slate-700">
        Page {currentPage} / {totalPages}
      </span>
      <Button onClick={onNextPage} disabled={currentPage >= totalPages}>
        Next
      </Button>
    </div>
  );
}
