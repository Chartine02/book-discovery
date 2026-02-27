export const resolveCoverUrl = (url: string | undefined): string => {
    if (!url) return "/book-stack.jpg";
    if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) return url;
    return `/${url}`;
  };