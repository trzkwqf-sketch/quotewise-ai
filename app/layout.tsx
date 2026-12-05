import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'QuoteWise AI',description:'맞춤형 구매 의사결정 지원'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ko"><body>{children}</body></html>}
