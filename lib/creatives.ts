// lib/creatives.ts
// Every ad creative we show: the /creatives page shows PORTFOLIO_CREATIVES, the homepage carousel HOME_CREATIVES.
// Only creatives the client is happy to have shown publicly go here.
//
// Adding one:
//   image: a WebP under 100 kB in public/home/creatives/ (900 px wide for square or 4:5, 720×1280 for 9:16).
//          ratio is width/height: 1 for square, 0.8 for 4:5, 0.5625 for 9:16.
//   video: the Wistia media id, plus a sharp 9:16 WebP poster in public/home/creatives/ (Wistia's own
//          thumbnail is low-res). Videos are always 9:16.

export type Engine = "d2c" | "leadgen";

export interface Creative {
  id: string;
  kind: "image" | "video";
  format: string; // shown on the card, e.g. "Product static"
  brand: string;
  industry: string;
  engine: Engine; // which practice the client sits in: the /creatives filter tabs
  alt: string;
  src?: string; // image
  ratio?: number; // image width / height
  wistia?: string; // video
  poster?: string; // video
  preview?: string; // video: a small muted MP4 from Wistia, autoplayed in the /creatives hero
}

const P = "/home/creatives/";

export const creatives: Creative[] = [
  { id: "gharaana-sofa", kind: "image", format: "Product static", brand: "Gharaana", industry: "Furniture & home décor", engine: "d2c", src: `${P}gharaana-sloan-sofa-static.webp`, ratio: 1, alt: "Gharaana static ad for the Sloan Plush wooden sofa set" },
  { id: "ada-ai-video", kind: "video", format: "AI video", brand: "ADA Supplies", industry: "Industrial & safety supplies", engine: "d2c", wistia: "hu88pbuuuc", preview: "https://embed-ssl.wistia.com/deliveries/2e2da922b772b9d17b820b681c4d484b4a838b1a.mp4", poster: `${P}ada-supplies-ai-video-poster.webp`, alt: "ADA Supplies AI video ad" },
  { id: "orl-complete-routine", kind: "image", format: "Kit static", brand: "My Orl-Care", industry: "Oral care", engine: "d2c", src: `${P}my-orl-care-product-static.webp`, ratio: 1, alt: "My Orl-Care static ad showing the complete oral care routine" },
  { id: "ipstudy-script", kind: "video", format: "Script video", brand: "IP Study", industry: "Education publishing", engine: "leadgen", wistia: "2pr3bmj1ir", preview: "https://embed-ssl.wistia.com/deliveries/9de5e02fd831bbdd84f6552c6b1ca4245702aa31.mp4", poster: `${P}ip-study-active-play-poster.webp`, alt: "IP Study scripted video ad on active play" },
  { id: "ada-cyber-monday", kind: "image", format: "Offer story", brand: "ADA Supplies", industry: "Industrial & safety supplies", engine: "d2c", src: `${P}ada-supplies-cyber-monday-story.webp`, ratio: 0.5625, alt: "ADA Supplies Cyber Monday story ad: 10% off safety equipment" },
  { id: "agastya-event", kind: "video", format: "Event ad", brand: "Agastya", industry: "Education", engine: "leadgen", wistia: "iklsm51nkh", preview: "https://embed-ssl.wistia.com/deliveries/7b4372d01ca31ab0dce267fa2c51966b5942a0eb.mp4", poster: `${P}agastya-fomo-ad-poster.webp`, alt: "Agastya International Foundation video ad for the Education Leaders Conclave 2026" },
  { id: "ada-built-for-people", kind: "image", format: "Brand static", brand: "ADA Supplies", industry: "Industrial & safety supplies", engine: "d2c", src: `${P}ada-supplies-built-for-the-people.webp`, ratio: 1, alt: "ADA Supplies brand ad: Built for the people who keep America working" },
  { id: "ipstudy-product", kind: "video", format: "Product video", brand: "IP Study", industry: "Education publishing", engine: "leadgen", wistia: "t27axnwdvv", preview: "https://embed-ssl.wistia.com/deliveries/d80ba99a71a20379d2ffa1375ec77adfb816c549.mp4", poster: `${P}ip-study-active-play-2-poster.webp`, alt: "IP Study video ad for the Active Play learning kit" },
  { id: "ada-motion-video", kind: "video", format: "Motion video", brand: "ADA Supplies", industry: "Industrial & safety supplies", engine: "d2c", wistia: "9gewwtgq7w", preview: "https://embed-ssl.wistia.com/deliveries/34dea79d64e46ecc372dc703551370b44c64744e.mp4", poster: `${P}ada-supplies-motion-video-poster.webp`, alt: "ADA Supplies motion video ad" },
  { id: "helper4u-nri-parents", kind: "image", format: "Care story", brand: "Helper4U", industry: "Home services", engine: "leadgen", src: `${P}helper4u-nri-parents-care-story.webp`, ratio: 0.5625, alt: "Helper4U story ad: hire trusted care for your parents in India while living abroad" },
  { id: "helper4u-japa-nanny", kind: "image", format: "Service static", brand: "Helper4U", industry: "Home services", engine: "leadgen", src: `${P}helper4u-japa-nanny-static.webp`, ratio: 0.8, alt: "Helper4U ad: looking for a japa nanny or babysitter for your newborn" },
  { id: "gharaana-marathi-dining", kind: "image", format: "Regional story", brand: "Gharaana", industry: "Furniture & home décor", engine: "d2c", src: `${P}gharaana-panash-dining-marathi-story.webp`, ratio: 0.6076, alt: "Gharaana Marathi-language story ad for the Panash dining table" },
  { id: "sevora-pujo", kind: "image", format: "Festive story", brand: "Sevora", industry: "Fashion", engine: "d2c", src: `${P}sevora-pujo-favourites-story.webp`, ratio: 0.5625, alt: "Sevora story ad: shop Pujo favourites with 60-minute delivery" },
  { id: "sofara-nook", kind: "image", format: "Product story", brand: "Sofara", industry: "Furniture & home décor", engine: "d2c", src: `${P}sofara-nook-sofa-story.webp`, ratio: 0.5625, alt: "Sofara story ad for the Canadian-made Nook sofa" },
  { id: "ada-winter-offer", kind: "image", format: "Seasonal offer", brand: "ADA Supplies", industry: "Industrial & safety supplies", engine: "d2c", src: `${P}ada-supplies-winter-safety-offer.webp`, ratio: 0.8, alt: "ADA Supplies offer ad: 10% off winter safety gear" },
  { id: "agastya-countdown", kind: "image", format: "Countdown static", brand: "Agastya", industry: "Education", engine: "leadgen", src: `${P}agastya-conclave-countdown.webp`, ratio: 0.858, alt: "Agastya countdown ad: 49 days left to the Education Leaders Conclave 2026" },
  { id: "agastya-ai-teachers", kind: "image", format: "Thought leadership", brand: "Agastya", industry: "Education", engine: "leadgen", src: `${P}agastya-ai-teachers-thought-leadership.webp`, ratio: 0.8, alt: "Agastya ad: will AI replace teachers or empower them?" },
  { id: "agastya-ai-stat", kind: "image", format: "Stat static", brand: "Agastya", industry: "Education", engine: "leadgen", src: `${P}agastya-teachers-using-ai-stat.webp`, ratio: 0.8, alt: "Agastya ad: 3 out of 4 teachers are already using AI" },
  { id: "helper4u-ganesh", kind: "image", format: "Festive greeting", brand: "Helper4U", industry: "Home services", engine: "leadgen", src: `${P}helper4u-ganesh-chaturthi-greeting.webp`, ratio: 0.8272, alt: "Helper4U Ganesh Chaturthi festive greeting post" },
  { id: "gharaana-soft-moments", kind: "image", format: "Product story", brand: "Gharaana", industry: "Furniture & home décor", engine: "d2c", src: `${P}gharaana-soft-slow-moments-story.webp`, ratio: 0.6025, alt: "Gharaana story ad: made for soft, slow moments" },
  { id: "sevora-ai-video", kind: "video", format: "AI video", brand: "Sevora", industry: "Fashion", engine: "d2c", wistia: "p4hx4letpz", preview: "https://embed-ssl.wistia.com/deliveries/75aa90ef4539421b11540d49db605dc38f06da40.mp4", poster: `${P}sevora-ai-video-poster.webp`, alt: "Sevora AI video ad: festive outfits delivered in 60 minutes" },
  { id: "ipstudy-active-play-script", kind: "video", format: "Script video", brand: "IP Study", industry: "Education publishing", engine: "leadgen", wistia: "xh3ntfwwda", preview: "https://embed-ssl.wistia.com/deliveries/e5ad6f3aeab0bec8b7649fcba2c179a4fec9f2a2.mp4", poster: `${P}ipstudy-active-play-script-poster.webp`, alt: "IP Study scripted video ad for the Active Play learning kit" },
  { id: "ipstudy-active-play-product", kind: "video", format: "Product video", brand: "IP Study", industry: "Education publishing", engine: "leadgen", wistia: "u8aphlxq72", preview: "https://embed-ssl.wistia.com/deliveries/a8863217c53bbc6393a3308c9e80ba131a493252.mp4", poster: `${P}ipstudy-active-play-product-poster.webp`, alt: "IP Study product video ad for the Active Play learning kit" },
  { id: "helper4u-job-seeker", kind: "video", format: "Recruitment video", brand: "Helper4U", industry: "Home services", engine: "leadgen", wistia: "0d3qxsqyyo", preview: "https://embed-ssl.wistia.com/deliveries/d75b6a1f76c25c30ea64df97301031d004663777.mp4", poster: `${P}helper4u-job-seeker-poster.webp`, alt: "Helper4U video ad recruiting domestic workers looking for jobs" },
  { id: "gharaana-post-diwali", kind: "video", format: "Festive campaign video", brand: "Gharaana", industry: "Furniture & home décor", engine: "d2c", wistia: "300zs06h02", preview: "https://embed-ssl.wistia.com/deliveries/94de07b673a62e75f9b80f8a0991fc0066806b08.mp4", poster: `${P}gharaana-post-diwali-poster.webp`, alt: "Gharaana post-Diwali campaign video ad" },
  { id: "agastya-fomo-video", kind: "video", format: "Event ad", brand: "Agastya", industry: "Education", engine: "leadgen", wistia: "j5fslzmg64", preview: "https://embed-ssl.wistia.com/deliveries/ec6ac6afd4c84d50b2b113818e27a560be88edeb.mp4", poster: `${P}agastya-fomo-video-poster.webp`, alt: "Agastya video ad for the Education Leaders Conclave 2026" },
  { id: "agastya-countdown-video", kind: "video", format: "Countdown video", brand: "Agastya", industry: "Education", engine: "leadgen", wistia: "43g8czlq7r", preview: "https://embed-ssl.wistia.com/deliveries/285d1ee6cf9f3f2538c4494f81dc2843c470d996.mp4", poster: `${P}agastya-countdown-video-poster.webp`, alt: "Agastya countdown video: 2 days left to the Education Leaders Conclave" },
  { id: "ada-product-usage-video", kind: "video", format: "Product usage video", brand: "ADA Supplies", industry: "Industrial & safety supplies", engine: "d2c", wistia: "g1pc5kdxbx", preview: "https://embed-ssl.wistia.com/deliveries/b7a148bc985b7337e33466c78ef83f27189454b4.mp4", poster: `${P}ada-product-usage-video-poster.webp`, alt: "ADA Supplies product usage video ad" },
  { id: "ada-ai-video-nov", kind: "video", format: "AI video", brand: "ADA Supplies", industry: "Industrial & safety supplies", engine: "d2c", wistia: "9n7vt9qu4v", preview: "https://embed-ssl.wistia.com/deliveries/4bef9928e80e47a3fc9e65cc99fcf2bf42669b69.mp4", poster: `${P}ada-ai-video-nov-poster.webp`, alt: "ADA Supplies AI video ad" },
  { id: "sofara-ai-video", kind: "video", format: "AI video", brand: "Sofara", industry: "Furniture & home décor", engine: "d2c", wistia: "slzmqnz40n", preview: "https://embed-ssl.wistia.com/deliveries/970576dd4b2823212b48011af793842a8fe61bde.mp4", poster: `${P}sofara-ai-video-poster.webp`, alt: "Sofara AI video ad" },
];

// The homepage carousel, left to right (the middle one starts centred).
export const HOME_CREATIVES = [
  "gharaana-sofa",
  "ada-ai-video",
  "orl-complete-routine",
  "ipstudy-script",
  "ada-cyber-monday",
  "agastya-event",
  "ada-built-for-people",
  "ipstudy-product",
  "ada-motion-video",
];

// The /creatives page (hero wall and gallery).
export const PORTFOLIO_CREATIVES = [
  "helper4u-nri-parents",
  "helper4u-japa-nanny",
  "gharaana-marathi-dining",
  "sevora-pujo",
  "sofara-nook",
  "ada-built-for-people",
  "ada-winter-offer",
  "ada-cyber-monday",
  "agastya-countdown",
  "agastya-ai-teachers",
  "agastya-ai-stat",
  "helper4u-ganesh",
  "gharaana-sofa",
  "gharaana-soft-moments",
  "sevora-ai-video",
  "ipstudy-active-play-script",
  "ipstudy-active-play-product",
  "helper4u-job-seeker",
  "gharaana-post-diwali",
  "agastya-fomo-video",
  "agastya-countdown-video",
  "ada-product-usage-video",
  "ada-ai-video-nov",
  "sofara-ai-video",
];

export const byId = (id: string) => {
  const c = creatives.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown creative: ${id}`);
  return c;
};

export const wistiaEmbed = (id: string) => `https://fast.wistia.net/embed/iframe/${id}?autoPlay=true&playerColor=2949E5&fitStrategy=cover`;
