import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <p>© {year ?? ""} New A.G.E Xclusive Tech, LLC</p>
        <div className="flex items-center gap-4 font-mono text-xs">
          <a href="https://github.com/AbanoubGeorge" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors">github ↗</a>
          <a href="https://www.linkedin.com/in/george-abanoub/" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors">linkedin ↗</a>
          <a href="mailto:abanoubgeorge@newagextech.com" className="hover:text-teal-400 transition-colors">email ↗</a>
        </div>
      </div>
    </footer>
  );
}