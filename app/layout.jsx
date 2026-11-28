import { Unbounded, Inter, Italiana } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/Cart";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const display = Unbounded({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--f-display" });
const body = Inter({ subsets: ["latin"], variable: "--f-body" });
const serif = Italiana({ subsets: ["latin"], weight: "400", variable: "--f-serif" });

export const metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: "DO48 Studios — Elevated Basics",
  description:
    "DO48 STUDIOS transforma los básicos en piezas especiales. Camisetas exclusivas y versátiles desde Medellín, Colombia.",
  openGraph: { title: "DO48 Studios — Elevated Basics", images: ["/img/logo-full.jpg"] },
  icons: { icon: "/img/logo-full.jpg" },
};

export const viewport = { themeColor: "#050505" };

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable} ${serif.variable}`}>
      <body>
        <CartProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
