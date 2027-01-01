import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <p>© {year ?? ""} New A.G.E Xclusive Tech, LLC</p>
        <p className="font-mono text-xs">New Abanoub George Exclusive Tech</p>
      </div>
    </footer>
  );
}