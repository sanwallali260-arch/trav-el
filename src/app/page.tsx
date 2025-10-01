// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-blue-50 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-blue-900 mb-4">
        Explore the World
      </h1>

      {/* Subtext */}
      <p className="text-lg text-blue-700 mb-6 text-center max-w-xl">
        Adventure awaits you! Pack your bags and let’s discover new places,
        cultures, and unforgettable memories together.
      </p>

      {/* Picture */}
      <img
        src="/travel.jpg"
        alt="Travel Destination"
        className="max-w-3xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
