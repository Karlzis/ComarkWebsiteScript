import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comark",
  description: "Industrial Internet Communication",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
