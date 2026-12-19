export const buildUnsplashSrcSet = (src: string, widths: number[]) => {
  if (!src.includes("images.unsplash.com")) return undefined;
  return widths
    .map((width) => {
      const url = /([?&])w=\d+/.test(src)
        ? src.replace(/([?&])w=\d+/, `$1w=${width}`)
        : `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
      return `${url} ${width}w`;
    })
    .join(", ");
};
