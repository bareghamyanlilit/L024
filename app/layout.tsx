import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Արտակ և Զոյա",
  description: "Արտակ և Զոյա",
  openGraph: {
    title: "Արտակի և Զոյայի հարսանեկան հրավիրատոմս",
    description: "Հրավիրատոմս",
    url: "https://artak-zoya.vercel.app/",
    siteName: "Արտակ և Զոյա",
    images: [
      {
        url: "/image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="mx-auto max-w-md overflow-x-hidden " style={{ whiteSpace: "pre-line" }}
      >
          {children}
      </body>
    </html>
  );
}
