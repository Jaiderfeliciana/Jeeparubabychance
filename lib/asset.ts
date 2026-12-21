/** URL of a file in public/, including the base path when the site is in a subfolder. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
