import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Al Mamun Hossen | Designer & Developer",
  description:
    "Personal portfolio of Al Mamun Hossen, showcasing UI/UX design, web design, WordPress, graphic design and OpenType font development.",
  metadataBase: new URL("https://almamunhossen.com")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}