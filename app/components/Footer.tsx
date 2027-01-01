export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} New A.G.E Xclusive Tech, LLC</p>
        <p className="font-mono text-xs">New Abanoub George Exclusive Tech</p>
      </div>
    </footer>
  );
}