import { useState, useMemo, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ContestsList } from "@/components/contests/contests-list";
import { Header } from "@/components/contests/header";
import { ContestsFilter } from "@/components/contests/contests-filter";
import { ContestsPagination } from "@/components/contests/contests-pagination";
import { contestsData } from "@/data";
import { SelectedPlatformsList } from "@/components/contests/selected-platform-list";
import { useAuth0 } from "@auth0/auth0-react";
import { useFetch } from "@/hooks/useFetch";
import { api } from "@/api/api";

export default function ContestDashboard() {
  const { data: contestsData, loading:contestsLoading, fetchData:fetchContests } = useFetch();
  const { data: bookmarkData, loading:bookmarksLoading, fetchData:fetchBookmarks } = useFetch();
  const { isAuthenticated } = useAuth0();
  const [contests, setContests] = useState([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState(["All"]);
  const [activeTab, setActiveTab] = useState("current");
  const [currentPage, setCurrentPage] = useState(1);
  const contestsPerPage = 3;

  useEffect(() => {
    console.log("helll");
    console.log(contestsData);
    // console.log(loading);
    // console.log(typeof api.getContests);
    fetchContests(api.getContests);
  }, []);

  useEffect(() => {
    console.log(contestsData);
    contestsData ? setContests(contestsData) : "";
  }, [contestsData]);

  useEffect(()=>{
    fetchContests(api.getContests);
  },[bookmarkData]);

  const filteredContests = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    console.log(contests);
    if (contests.length == 0 || !contests) {
      return null;
    }
    return contests
      ?.filter(
        (contest) =>
          selectedPlatforms.includes("All") ||
          selectedPlatforms.includes(contest.platform)
      )
      .filter((contest) =>
        activeTab === "current"
          ? contest.start_date.split("T")[0] >= today
          : contest.start_date.split("T")[0] < today
      );
  }, [contests, selectedPlatforms, activeTab]);

  const toggleBookmark = (contestId) => {
    console.log("bookmark...");
    // setContests(
    //   contests.map((contest) =>
    //     contest.id === contestId
    //       ? { ...contest, isBookmarked: !contest.isBookmarked }
    //       : contest
    //   )
    // );
    fetchBookmarks(api.bookMarkContest,[contestId]);
  };

  const handlePlatformChange = (platforms) => {
    setSelectedPlatforms(platforms); // Reset to first page when filter changes
    setCurrentPage(1);
  };

  const startIndex = (currentPage - 1) * contestsPerPage;
  const paginatedContests = filteredContests?.slice(
    startIndex,
    startIndex + contestsPerPage
  );

  return (
    <div className="w-[80%] mx-auto py-6 transition-colors duration-300">
      <Header />
      {contestsLoading && <>loading...</>}
      {isAuthenticated && contests?.length > 0 && (
        <Tabs defaultValue="current">
          <TabsList className="w-[80%] self-center p-6 flex items-center bg-white dark:bg-stone-950">
            <TabsTrigger
              value="current"
              className={
                "text-base p-4 data-[state=active]:text-gray-50 data-[state=active]:bg-gray-950 dark:data-[state=active]:text-gray-900 dark:bg-stone-900 dark:text-gray-300 dark:data-[state=active]:bg-gray-50 rounded-l-lg data-[state=active]:rounded-none data-[state=active]:rounded-l-lg bg-stone-100  shadow-none "
              }
              onClick={() => {
                setCurrentPage(1);
                setActiveTab("current");
              }}
            >
              Current Events
            </TabsTrigger>
            <TabsTrigger
              value="past"
              className={
                "text-base p-4 data-[state=active]:text-gray-50 data-[state=active]:bg-gray-950  dark:bg-stone-900 dark:text-gray-300 dark:data-[state=active]:text-gray-900 dark:data-[state=active]:bg-gray-50 bg-stone-100  rounded-r-lg data-[state=active]:rounded-none data-[state=active]:rounded-r-lg shadow-none"
              }
              onClick={() => {
                setCurrentPage(1);
                setActiveTab("past");
              }}
            >
              Past Events
            </TabsTrigger>
          </TabsList>

          <div className="w-full flex flex-col md:flex-row gap-6 mt-4 items-start">
            {/* Platform Filters */}
            <ContestsFilter
              selectedPlatforms={selectedPlatforms}
              setSelectedPlatforms={handlePlatformChange}
            />
            {/* Main Section */}
            <div className="w-full md:w-3/4">
              {/* Selected Categories */}
              <SelectedPlatformsList selectedPlatforms={selectedPlatforms} />

              {/* Contests List */}
              <TabsContent value="current">
                <ContestsList
                  contests={paginatedContests}
                  toggleBookmark={toggleBookmark}
                />
              </TabsContent>
              <TabsContent value="past">
                <ContestsList
                  contests={paginatedContests}
                  toggleBookmark={toggleBookmark}
                />
              </TabsContent>
              <ContestsPagination
                totalContests={filteredContests?.length}
                contestsPerPage={contestsPerPage}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            </div>
          </div>
        </Tabs>
      )}
      {!isAuthenticated && (
        <div className="text-center items-center text-2xl">
          Please login to continue...
        </div>
      )}
    </div>
  );
}
