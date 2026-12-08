import WebsiteCard from "./WebsiteCard";

const GRID_COLUMNS = {
  compact:
    "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-2.5",
  comfortable:
    "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3.5",
  spacious:
    "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4",
};

const LIST_GAPS = {
  compact: "gap-1.5",
  comfortable: "gap-2",
  spacious: "gap-3",
};

export default function WebsiteGrid({
  websites,
  viewMode = "grid",
  density = "comfortable",
  showDescriptions = true,
  showCategories = true,
  showDate = false,
  featuredHighlight = false,
}) {
  if (viewMode === "list") {
    return (
      <div
        className={`flex flex-col ${LIST_GAPS[density] || LIST_GAPS.comfortable}`}
      >
        {websites.map((website) => (
          <WebsiteCard
            key={website.id}
            website={website}
            viewMode="list"
            density={density}
            showDescriptions={showDescriptions}
            showCategories={showCategories}
            showDate={showDate}
            featuredHighlight={featuredHighlight}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`grid ${GRID_COLUMNS[density] || GRID_COLUMNS.comfortable}`}
    >
      {websites.map((website) => (
        <WebsiteCard
          key={website.id}
          website={website}
          viewMode="grid"
          density={density}
          showDescriptions={showDescriptions}
          showCategories={showCategories}
          showDate={showDate}
          featuredHighlight={featuredHighlight}
        />
      ))}
    </div>
  );
}
