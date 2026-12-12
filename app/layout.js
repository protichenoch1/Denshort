
import "./globals.css";

export const metadata = {
  title: "DENSHORT",
  description: "Watch exciting short dramas on DENSHORT.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
