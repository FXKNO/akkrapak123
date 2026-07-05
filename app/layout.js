import { Sarabun, Kanit, Outfit } from "next/font/google";
import "./globals.css";

const sarabun = Sarabun({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["thai", "latin"],
  variable: "--font-sarabun",
  display: "swap",
});

const kanit = Kanit({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["thai", "latin"],
  variable: "--font-kanit",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata = {
  title: "วิทยาลัยพณิชยการธนบุรี - Thonburi Commercial College",
  description: "เว็บไซต์อย่างเป็นทางการของวิทยาลัยพณิชยการธนบุรี (TCC) มุ่งมั่นพัฒนาการศึกษา ผลิตบุคลากรสายอาชีพสู่มาตรฐานสากล",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="th"
      className={`${sarabun.variable} ${kanit.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
