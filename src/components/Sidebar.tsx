const SORT_OPTIONS = [
  { value: "publishedAt|desc", label: "Newest First" },
  { value: "publishedAt|asc", label: "Oldest First" },
  { value: "rating|desc", label: "Highest Rated" },
  { value: "readCount|desc", label: "Most Read" },
];

const RATING_OPTIONS = [
  { value: 0, label: "All ratings" },
  { value: 2, label: "2+ stars" },
  { value: 3, label: "3+ stars" },
  { value: 4, label: "4+ stars" },
];

const TIME_FILTERS = [
  { id: "all", label: "All Time" },
  { id: "week", label: "This Week" },
  { id: "month", label: "This Month" },
  { id: "year", label: "This Year" },
];

const GENRE_FILTERS = [
  "Fiction",
  "Mystery & Thriller",
  "Romance",
  "Science Fiction",
  "Fantasy",
  "Biography",
  "History",
  "Self-Help",
  "Technology",
  "Young Adult",
];

const Sidebar = () => {
  return (
    <aside className="w-full lg:w-64 shrink-0 p-4 sm:p-6 border border-tertiary rounded-lg bg-white">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-primary">
          Filter &amp; Sort
        </h3>
        {<button className="text-sm text-blue hover:underline">Clear</button>}
      </div>

      <section className="mb-6">
        <h4 className="text-sm font-medium text-primary mb-3">Sort by</h4>
        <select className="w-full border border-tertiary rounded-md px-3 py-2 text-sm text-secondary bg-white">
          {SORT_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </section>

      <hr className="border-tertiary my-5" />

      <section className="mb-6">
        <h4 className="text-sm font-medium text-primary mb-3">Min. rating</h4>
        <ul className="space-y-1">
          {RATING_OPTIONS.map(({ value, label }) => (
            <li key={value}>
              <button
                className={
                  "block w-full text-left text-sm py-2 px-3 rounded-md transition-colorstext-secondary hover:bg-tertiary/30 hover:text-primary"
                }
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <hr className="border-tertiary my-5" />

      <section className="mb-6">
        <h4 className="text-sm font-medium text-primary mb-3">Release time</h4>
        <ul className="space-y-1">
          {TIME_FILTERS.map(({ id, label }) => (
            <li key={id}>
              <button
                className={
                  "block w-full text-left text-sm py-2 px-3 rounded-md transition-colors text-secondary hover:bg-tertiary/30 hover:text-primary"
                }
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <hr className="border-tertiary my-5" />

      <section>
        <h4 className="text-sm font-medium text-primary mb-3">Genre</h4>
        <ul className="space-y-1">
          {GENRE_FILTERS.map((g) => (
            <li key={g}>
              <button
                className={
                  "block w-full text-left text-sm py-2 px-3 rounded-md transition-colors text-secondary hover:bg-tertiary/30 hover:text-primary"
                }
              >
                {g}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
};

export default Sidebar;
