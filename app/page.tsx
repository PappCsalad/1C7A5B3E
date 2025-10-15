import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar />
      <section className="max-w-3xl mx-auto py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-6">Üdvözöl a Digitális Múzeum</h1>
        <p className="text-lg leading-relaxed">
          Fedezd fel a művészetet, történelmet és kultúrát egy új, modern formában —
          teljesen online. Böngéssz a galériában, és ismerd meg a háttértörténeteket.
        </p>
      </section>
    </main>
  );
}
