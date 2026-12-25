import { ogContentType, ogSize, renderOg } from "@/lib/og";
import { getSellGuide } from "@/lib/sell-guides";

export const alt = "Pasturelands: sell your home directly, with no agency fee.";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getSellGuide((await params).slug);
  return renderOg({
    eyebrow: guide?.eyebrow ?? "Sell your home",
    title: guide?.title ?? "Get a cash offer for your home.",
  });
}
