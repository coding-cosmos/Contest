import {  useMemo } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
  PaginationLink,
} from "@/components/ui/pagination";

function ContestsPagination({
  totalContests,
  contestsPerPage,
  setCurrentPage,
  currentPage
}) {

  const totalPages = useMemo(
    () => Math.ceil(totalContests / contestsPerPage),
    [totalContests, contestsPerPage]
  );

  return (
    <>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              className={"hover:border border-gray-900 dark:border-gray-50"}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
              }}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink
              className={
                "bg-gray-950 text-white dark:bg-white dark:text-gray-900"
              }
            >
              {currentPage}
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink
              className={"border border-gray-950 dark:border-white"}
            >
              {currentPage == totalPages ? "-" : totalPages}
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              className={" hover:border border-gray-900 dark:border-gray-50"}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
              }}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </>
  );
}

export { ContestsPagination };
