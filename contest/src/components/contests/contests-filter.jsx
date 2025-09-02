import { Checkbox } from "@/components/ui/checkbox";

function ContestsFilter({ selectedPlatforms, setSelectedPlatforms }) {
  const platforms = ["All", "codeforces", "leetcode", "codechef"];

  const handleFilter = (platform) => {
    let updatedSelectedPlatforms =
      platform != "All"
        ? !selectedPlatforms.includes(platform)
          ? [...selectedPlatforms.filter((p) => p != "All"), platform]
          : [...selectedPlatforms.filter((p) => p != platform)]
        : ["All"];

    updatedSelectedPlatforms =
      updatedSelectedPlatforms.length > 0 ? updatedSelectedPlatforms : ["All"];

    setSelectedPlatforms(updatedSelectedPlatforms);
  };

  return (
    <>
      <div className="w-full md:w-1/4 p-4 rounded-lg border border-gray-900 dark:border-gray-100">
        <h3 className="font-semibold text-lg mb-3 text-center">Platforms</h3>
        <div className="grid grid-rows-2 grid-cols-2 md:grid-cols-1 ">
          {platforms.map((platform) => (
            <div key={platform} className="flex items-center gap-2 mb-2">
              <Checkbox
                id={platform}
                className={"border border-gray-400 shadow-none"}
                checked={selectedPlatforms.includes(platform)}
                onCheckedChange={() => handleFilter(platform)}
              />
              <label htmlFor={platform} className="text-base">
                {platform}
              </label>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export { ContestsFilter };
