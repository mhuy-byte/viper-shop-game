import "./globals.css";

export const metadata = {
  title: "VIPER SHOP - Nạp Game",
  description: "Hệ thống nạp game VIPER SHOP"
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
