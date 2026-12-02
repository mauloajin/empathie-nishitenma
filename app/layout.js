import "./google-name.css";
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://empathie-nishitenma.vercel.app';

const originalMetadata = {
  metadataBase: new URL(siteUrl),
  title: 'Empathie（エンパティ）｜大阪・西天満、北新地のフレンチ',
  description: 'Empathie（エンパティ）は大阪市北区西天満のフレンチレストラン。日本の旬食材とフランス料理の伝統技法を融合したおまかせコース、営業時間、予約、アクセスをご案内します。',
  alternates: { canonical: '/' },
  openGraph: { title: 'Empathie（エンパティ）｜大阪・西天満のフレンチ', description: '北新地・淀屋橋・東梅田から徒歩圏内。日本の旬食材と伝統的なフランス料理を楽しむカウンターフレンチ。', url: '/', siteName: 'Empathie（エンパティ）', locale: 'ja_JP', type: 'website' },
  twitter: { card: 'summary', title: 'Empathie（エンパティ）｜大阪・西天満のフレンチ', description: '営業時間、コース、予約、アクセスのご案内。' },
  robots: { index: true, follow: true },
  verification: { google: 'ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM' },
};

export default function RootLayout({ children }) {
  return <html lang="ja"><body>{children}</body></html>;
}

export const metadata = {...originalMetadata, title:"Empathie エンパティ", openGraph:{...originalMetadata.openGraph,title:"Empathie エンパティ"},twitter:{...originalMetadata.twitter,title:"Empathie エンパティ"}};
