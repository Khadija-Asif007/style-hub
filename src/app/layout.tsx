// app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "StyleHub",
  description: "Trendy Fashion Website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 font-sans">
        <header className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
          <h1 className="text-3xl font-bold text-pink-600">StyleHub</h1>
          <nav className="space-x-6 text-lg">
            <a href="/" className="hover:text-pink-500 transition">Home</a>
            <a href="/about" className="hover:text-pink-500 transition">About</a>
            <a href="/contact" className="hover:text-pink-500 transition">Contact</a>
          </nav>
        </header>


        <main className="p-8">{children}</main>

        <footer className="bg-gray-100 text-center p-4 mt-8">
          © {new Date().getFullYear()} StyleHub. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
