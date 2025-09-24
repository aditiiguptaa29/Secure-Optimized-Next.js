export const revalidate = 60; // Revalidate every 60s (ISR)

export default function AboutPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">About Us</h1>
      <p className="mt-4 text-gray-600">
        This page uses Incremental Static Regeneration (ISR).
      </p>
    </div>
  );
}
