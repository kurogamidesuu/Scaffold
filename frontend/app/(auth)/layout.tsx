import type { Metadata } from "next";
import { Inter } from "next/font/google";
import '../globals.css'

const inter = Inter({
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: "Scaffold",
  description: "Define, create and manage moedls, and automatically generate CRUD APIs for them",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${inter.className} antialiased`}
      >
        <main className="flex flex-col h-screen bg-[#333533] text-[#e8eddf]">
          {children}
        </main>
      </body>
    </html>
  );
}
