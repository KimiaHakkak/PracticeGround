import "./globals.css";
import { CartProvider } from "@/components/Cart";
import { Rubik } from "next/font/google"
import Header from '@/components/Header'
import BubbleLayer from "@/components/BubbleLayer/BubbleLayer"
const rubik = Rubik({
  subsets: ['latin'],
  variable: '--font-rubik'
})

export const metadata = {
  title: "MANA yerba mate",
};

export default function RootLayout({ children }) {
  return (
    <html
      className={rubik.variable}
      lang="en"
    >
      <body>
        <BubbleLayer />
        <CartProvider>
          <Header />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
