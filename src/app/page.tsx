export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
      <h1 className="text-4xl font-bold mb-4">
        🎓 Apply BMB System
      </h1>

      <p className="text-lg mb-6 text-gray-300">
        Welcome! Your platform is now live on Vercel 🚀
      </p>

      <button className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition">
        Start Application
      </button>
    </main>
  );
}