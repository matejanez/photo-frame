import type { DriveImage } from "@/types/drive";
import type { DisplayOrder } from "@/types/settings";

export function sortImages(
  images: DriveImage[],
  order: DisplayOrder
): DriveImage[] {
  const sorted = [...images];

  switch (order) {
    case "random":
      // Fisher-Yates shuffle
      for (let i = sorted.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [sorted[i], sorted[j]] = [sorted[j], sorted[i]];
      }
      return sorted;

    case "newest":
      return sorted.sort(
        (a, b) =>
          new Date(b.createdTime).getTime() -
          new Date(a.createdTime).getTime()
      );

    case "oldest":
      return sorted.sort(
        (a, b) =>
          new Date(a.createdTime).getTime() -
          new Date(b.createdTime).getTime()
      );

    case "alphabetical":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));

    default:
      return sorted;
  }
}
