import Navbar from "@/components/Navbar";

const artworks = [
  { title: "Naplemente a tengeren", artist: "K. Andor", year: 2021 },
  { title: "Absztrakt forma", artist: "N. Léna", year: 2023 },
  { title: "Régi város", artist: "T. Márton", year: 2020 },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-800">
      <Navbar />
      <section className="max-w-4xl mx-auto py-16 px-6">
        <h1 className="text-3xl font-bold mb-8 text-center">Virtuális Galéria</h1>
        <div className="grid md:grid-cols-3 gap-8">
          {artworks.map((art, index) => (
            <div key={index} className="bg-white p-4 rounded-2xl shadow">
              <div className="h-40 bg-gray-200 rounded-xl mb-4"></div>
              <h2 className="text-xl font-semibold">{art.title}</h2>
              <p className="text-sm text-gray-500">
                {art.artist} – {art.year}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
