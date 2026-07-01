import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";

function PaginationControls({ page, totalPages, onPageChange }) {
  const safePage = page || 1;
  const safeTotalPages = Math.max(totalPages || 1, 1);

  if (safeTotalPages <= 1) return null;

  const pages = Array.from({ length: safeTotalPages }, (_, index) => index + 1);

  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="outline"
        size="icon"
        disabled={safePage <= 1}
        onClick={() => onPageChange(safePage - 1)}
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="sr-only">Previous page</span>
      </Button>
      {pages.map((pageNumber) => (
        <Button
          key={pageNumber}
          variant={pageNumber === safePage ? "default" : "outline"}
          size="sm"
          className="h-9 min-w-9"
          onClick={() => onPageChange(pageNumber)}
        >
          {pageNumber}
        </Button>
      ))}
      <Button
        variant="outline"
        size="icon"
        disabled={safePage >= safeTotalPages}
        onClick={() => onPageChange(safePage + 1)}
      >
        <ChevronRight className="h-4 w-4" />
        <span className="sr-only">Next page</span>
      </Button>
    </div>
  );
}

export default PaginationControls;
