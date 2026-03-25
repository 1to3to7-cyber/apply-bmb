import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-4xl mb-4">🎓 Apply BMB System</h1>

      <Link href="/apply">
        <button className="bg-blue-600 px-6 py-3 rounded">
          Start Application
        </button>
      </Link>
    </main>
  );
}