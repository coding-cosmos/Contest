import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate, getTimeFromNow } from "@/utils/dateUtils";
import { Bookmark } from "lucide-react";

function ContestCard({ contest, toggleBookmark }) {
  return (
    <>
      <Card className="bg-white dark:bg-stone-950 py-4 md:py-6 mb-4 border border-gray-900 dark:border-gray-100 rounded-lg">
        <CardContent className="px-2 md:px-6 grid grid-cols-2 grid-rows-3">
          <h4 className="font-semibold text-base md:text-lg row-start-1 row-end-2 col-span-3">
            {contest.title}
          </h4>
          <Bookmark
            className="w-4 h-4 md:w-5 md:h-5 row-start-1 row-end-2 place-self-start justify-self-end text-gray-950 dark:text-white"
            fill={contest.isBookmarked ? "currentColor" : "transparent"}
            onClick={() => toggleBookmark(contest._id)}
          />

          <p className="text-sm text-gray-500 dark:text-gray-300 row-start-2 row-end-3 col-span-3">
            Date: {formatDate(contest.start_date)} |{" "}
            {getTimeFromNow(contest.start_date) != -1
              ? `Starts In: ${getTimeFromNow(contest.start_date)}`
              : "Done"}
          </p>

          <div className="flex gap-2 row-start-3 row-end-4 col-start-2 col-end-3 place-self-end">
            <Button variant="default">
              <a href={contest.contest_link}>Visit</a>
            </Button>
            <Button variant="outline">
              <a href={contest.solution_link}></a>View Solution
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

export { ContestCard };
