export const normalizePathname = (href: string): string => {
  const withoutHash = href.split("#")[0] ?? "/";
  const withoutQuery = withoutHash.split("?")[0] ?? "/";
  if (withoutQuery.length > 1 && withoutQuery.endsWith("/")) {
    return withoutQuery.slice(0, -1);
  }
  return withoutQuery || "/";
};

export const isInternalNavigableHref = (href: string): boolean => {
  return (
    href.startsWith("/") &&
    !href.startsWith("//") &&
    !href.startsWith("/api/")
  );
};
