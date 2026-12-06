import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Your Stay - L'escapade Resort",
  description:
    "Check availability and book your stay at L'escapade Resort in North Bali.",
  alternates: { canonical: "/booking" },
};

export default function BookingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
