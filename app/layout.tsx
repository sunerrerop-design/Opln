import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Opln — Lead Scanner",
  description: "หาลูกค้า SME ที่ขายดีแต่ยังไม่มีเว็บไซต์",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="min-h-screen">
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-bold tracking-tight">
              Opln <span className="text-indigo-600">Lead Scanner</span>
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/" className="hover:text-indigo-600">
                ค้นหา
              </Link>
              <Link href="/leads" className="hover:text-indigo-600">
                Leads ที่บันทึก
              </Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
