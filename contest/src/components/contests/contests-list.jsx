import { ContestCard } from "@/components/contests/contest-card";

function ContestsList({ contests,toggleBookmark }) {
 
   console.log(contests);
  return (
    <>
      {contests.map((contest, index) => (
        <ContestCard
          contest={contest}
          key={index}
          toggleBookmark={toggleBookmark}
        />
      ))}
    </>
  );
}

export { ContestsList };
