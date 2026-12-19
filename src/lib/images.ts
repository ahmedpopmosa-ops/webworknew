// Responsive images for Unsplash URLs: the same photo at several widths, so phones download a
// small file. Returns undefined for other images (use their own size).
export const unsplashSrcSet = (url: string | undefined) =>
  url && url.includes('images.unsplash.com')
    ? [400, 640, 800, 1200].map(w => `${url.replace(/([?&])w=\d+/, `$1w=${w}`).replace(/([?&])q=\d+/, '$1q=70')} ${w}w`).join(', ')
    : undefined;
