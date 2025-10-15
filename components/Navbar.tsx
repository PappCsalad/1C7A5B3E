import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-8 flex justify-center space-x-8">
      <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">Főoldal</Link>
      <Link href="/gallery" className="text-gray-700 hover:text-blue-600 font-medium">Galéria</Link>
      <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium">Rólunk</Link>
    </nav>
  );
}
