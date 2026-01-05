/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/preloadAssets.ts
export async function preloadAssets(): Promise<void> {
  // 1. Wait for all images
  const images = Array.from(document.images);
  const imagePromises = images.map(
    (img) =>
      new Promise<void>((resolve, reject) => {
        if (img.complete) return resolve();
        img.onload = () => resolve();
        img.onerror = () => reject();
      })
  );

  // 2. Wait for custom fonts
  const fontPromises = (document as any).fonts ? (document as any).fonts.ready : Promise.resolve();

  // 3. Wait for other async assets (videos etc.)
  // Example: if you have a video tag
  const videos = Array.from(document.querySelectorAll('video'));
  const videoPromises = videos.map(
    (video) =>
      new Promise<void>((resolve) => {
        if (video.readyState >= 3) return resolve();
        video.oncanplaythrough = () => resolve();
      })
  );

  // Wait for all
  await Promise.all([...imagePromises, fontPromises, ...videoPromises]);
}
