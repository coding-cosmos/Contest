import { Badge } from "@/components/ui/badge";

function SelectedPlatformsList({ selectedPlatforms }) {
  return (
    <>
      <div className="flex flex-wrap gap-2 mb-2 ">
        {selectedPlatforms.map((platform) => (
          <Badge key={platform} className="cursor-pointer m-0 p-0 px-2 py-1.25">
            {platform}
          </Badge>
        ))}
      </div>
    </>
  );
}

export { SelectedPlatformsList };
