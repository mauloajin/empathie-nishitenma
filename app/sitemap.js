export const dynamic = "force-static";
export default function sitemap(){const base=process.env.NEXT_PUBLIC_SITE_URL||'https://empathie-nishitenma.vercel.app';return [{url:base,lastModified:new Date(),changeFrequency:'weekly',priority:1}]}
