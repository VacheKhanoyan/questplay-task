import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-indigo-600">
          Questplay Lobby
        </Link>
      </nav>
    </header>
  );
}