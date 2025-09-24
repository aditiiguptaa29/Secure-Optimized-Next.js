import Image from "next/image";

export default function HomePage() {
  return (
    <section className="p-8 text-center">
      <h1 className="text-4xl font-bold">Welcome to Next.js Dashboard</h1>
      <p className="mt-4 text-gray-600">
        A secure and optimized Next.js application.
      </p>
      <div className="mt-6 flex justify-center">
        <Image
          src="/hero.jpg"
          width={600}
          height={300}
          alt="Hero"
          priority
        />
      </div>
    </section>
  );
}
