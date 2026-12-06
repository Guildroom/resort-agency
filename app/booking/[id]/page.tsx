import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { rooms } from "@/lib/rooms";
import RoomDetailClient from "./RoomDetailClient";

export async function generateStaticParams() {
  return rooms.map((room) => ({
    id: room.id,
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const room = rooms.find((room) => room.id === id);

  if (!room) {
    return { title: "Room not found - L'escapade Resort" };
  }

  return {
    title: `${room.name} - L'escapade Resort`,
    description: room.content.summary,
    alternates: { canonical: `/booking/${room.id}` },
  };
}

export default async function BookingDetailPage({ params }: PageProps) {
  const { id } = await params;

  if (!rooms.some((room) => room.id === id)) {
    return notFound();
  }

  return <RoomDetailClient roomId={id} />;
}
