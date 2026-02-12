export default function Footer() {
  return (
    <footer className="border-t bg-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Questplay Casino.
      </div>
    </footer>
  );
}