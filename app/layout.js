import "./globals.css";
import Header from "./components/Header";

export const metadata = {
  title: "RYD Reports",
  description: "SAP Reporting App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#F5F6F7] text-[#1E2A38]">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}