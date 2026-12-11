import { Cairo, Outfit } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "نادي القمة الرياضي | Al-Qimma Sports & Social Club",
  description:
    "نادي رياضي واجتماعي متكامل بمواصفات عالمية — كرة قدم، سباحة أولمبية، تنس، ولياقة بدنية.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${outfit.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#07090C] text-[#F8FAFC] selection:bg-[#B8FF2C] selection:text-[#07090C] overflow-x-hidden">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
