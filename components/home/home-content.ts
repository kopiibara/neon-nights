export const brandLogoUrl =
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/N%20logo.png";

export const floorPlanReservationUrl =
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/Neon%20Nights%20Floor%20Plan%202026.jpg";

export const reservationFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLScd-sjnQ_GSXYnC3D_EnzpVWGIhAx7NXzVls8_P3CY1UosLAg/viewform";
export const whatsappUrl = "https://wa.me/639566186896";
export const astronautUrl =
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/astronaut.png";

export const experienceVideoUrl =
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/nn-video.mp4";

/** Tiny SVG poster so the video slot has dimensions before the MP4 loads (no extra network). */
export const experienceVideoPosterUrl =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#050510"/><stop offset="1" stop-color="#120828"/></linearGradient></defs><rect width="1920" height="1080" fill="url(%23p)"/><text x="50%" y="52%" text-anchor="middle" fill="rgba(241,201,50,0.35)" font-family="system-ui,sans-serif" font-size="42" font-weight="700">NEON NIGHTS</text></svg>',
  );

export const googleMapsDirectionsUrl =
  "https://maps.app.goo.gl/qbPydKtMWJoRpadeA";
export const googleMapsEmbedUrl =
  "https://www.google.com/maps?q=5021%20P.%20Burgos%20St.%2C%20Poblacion%2C%20Makati&z=16&output=embed";

export const MUSIC_SOURCE_URLS = [
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/Drake%20feat.%20Kyla%20%26%20Wizkid%20-%20One%20Dance%20%28JM%20Remix%29%20%28TikTok%20Version%29.mp3",
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/Titi%20Me%20Pregunto%20-%20Bad%20Bunny%20%28Intro%20Edit%29%20-%20DJ%20Javier%20Rios.mp3",
  "https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/We%20Found%20Love%20x%20I%20Gotta%20Feeling%20%28Mashup%29.mp3",
] as const;
