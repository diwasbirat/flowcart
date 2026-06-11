import React from "react";
import "../index.css";
import ReactQueryProvider from "./providers/ReactQueryProvider";

export const metadata = {
  title: "FlowCart — Curated Modern Lifestyle Essentials",
  description: "Premium curated modern lifestyle products and digital console.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ReactQueryProvider>
          <div id="root">{children}</div>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
