import "./globals.css";
import { Rubik } from "next/font/google"
import Header from '@/components/Header'

const rubik = Rubik({
  subsets: ['latin'],
  variable: '--font-rubik'
})

export const metadata = {
  title: "MANA yerba mate",
};

export default function RootLayout({children}) {
  return (
    <html
      className= {rubik.variable}
      lang="en"
    >
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
