
import "./globals.css";

import AnnouncementBar from "./components/AnnouncementBar/AnnouncementBar";
import Header from "./components/Header/Header";

export const metadata = {
  title: "Mana Yerba Maté",
  description: "Natural energy, fresh flavors, and sparkling yerba maté.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AnnouncementBar />
        <Header />
        {children}
      </body>
    </html>
  );
}
