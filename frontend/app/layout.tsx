import Script from "next/script";
// import Header from "@/components/Header";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <html lang="en">
        <body className="bg-gray-50">
          {/* <Header /> */}
          <main>{children}</main>
          {/* Midtrans Snap.js */}
          <Script
            src="https://app.sandbox.midtrans.com/snap/snap.js"
            data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
          />
        </body>
      </html>
    </AuthProvider>
  );
}
