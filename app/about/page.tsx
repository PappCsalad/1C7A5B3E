import Navbar from "@/components/Navbar";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar />
      <section className="max-w-3xl mx-auto py-20 px-6 text-center">
        <h1 className="text-3xl font-bold mb-6">A projektről</h1>
        <p className="text-lg leading-relaxed">
          Ez a projekt a modern webes technológiák erejét mutatja be. 
          A célunk, hogy a művészet mindenki számára elérhető legyen, 
          bárhol és bármikor.
        </p>
        <p className="mt-6 text-sm text-gray-500">
          Fejlesztve Next.js, React és Tailwind CSS segítségével.
        </p>
      </section>
    </main>
  );
}
