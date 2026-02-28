import { useBooksContext } from "../context/useBooksContext";
import { SORT_OPTIONS, RATING_OPTIONS, TIME_FILTERS, GENRE_FILTERS } from "./Sidebar.constants";

const activeBtn = "bg-primary text-white";
const idleBtn = "text-secondary hover:bg-tertiary/30 hover:text-primary";
const btnBase = "block w-full text-left text-sm py-2 px-3 rounded-md transition-colors";

const Sidebar = () => {
  const { filters, setFilter, clearFilters } = useBooksContext();

  const handleSort = (value: string) => {
    const [sort, order] = value.split("|");
    setFilter("sort", sort);
    setFilter("order", order);
  };

  const handleGenre = (genre: string) =>
    setFilter("genre", filters.genre === genre ? undefined : genre);

  const currentSort = filters.sort && filters.order
    ? `${filters.sort}|${filters.order}`
    : "";

  return (
    <aside className="w-full lg:w-64 shrink-0 p-4 sm:p-6 border border-tertiary rounded-lg bg-white">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-primary">Filter &amp; Sort</h3>
        <button onClick={clearFilters} className="text-sm text-blue hover:underline">
          Clear
        </button>
      </div>

      <section className="mb-6">
        <h4 className="text-sm font-medium text-primary mb-3">Sort by</h4>
        <select
          value={currentSort}
          onChange={(e) => handleSort(e.target.value)}
          className="w-full border border-tertiary rounded-md px-3 py-2 text-sm text-secondary bg-white"
        >
          <option value="">Default</option>
          {SORT_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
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
                onClick={() => setFilter("minRating", value)}
                className={`${btnBase} ${filters.minRating === value ? activeBtn : idleBtn}`}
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
                onClick={() => setFilter("timeFilter", id)}
                className={`${btnBase} ${filters.timeFilter === id ? activeBtn : idleBtn}`}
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
                onClick={() => handleGenre(g)}
                className={`${btnBase} ${filters.genre === g ? activeBtn : idleBtn}`}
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
