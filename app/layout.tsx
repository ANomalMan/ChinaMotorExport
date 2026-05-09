import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ChinaMotorExport — Quality Used Cars Direct from China",
  description:
    "Source quality used cars directly from licensed Chinese dealers. Inspection, paperwork and FOB shipping handled. Markets: Africa, Middle East, South America.",
  metadataBase: new URL("https://chinamotorexport.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
