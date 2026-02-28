export const SORT_OPTIONS = [
  { value: "publishedAt|desc", label: "Newest First" },
  { value: "publishedAt|asc", label: "Oldest First" },
  { value: "rating|desc", label: "Highest Rated" },
  { value: "readCount|desc", label: "Most Read" },
];

export const RATING_OPTIONS = [
  { value: 0, label: "All ratings" },
  { value: 2, label: "2+ stars" },
  { value: 3, label: "3+ stars" },
  { value: 4, label: "4+ stars" },
];

export const TIME_FILTERS = [
  { id: "all", label: "All Time" },
  { id: "week", label: "This Week" },
  { id: "month", label: "This Month" },
  { id: "year", label: "This Year" },
];

export const GENRE_FILTERS = [
  "Fiction", "Mystery & Thriller", "Romance", "Science Fiction",
  "Fantasy", "Biography", "History", "Self-Help", "Technology", "Young Adult",
];
