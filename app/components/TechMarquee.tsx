const TECHS = [
  "React.js", "Angular", "Node.js", "JavaScript", "Python", "Java",
  "C# / .NET", "C++", "PHP", "SQL", "HTML", "CSS", "GitHub", "Square",
  "AWS", "Agile", "EHR Integration", "HIPAA",
];

export default function TechMarquee() {
  return (
    <div className="overflow-hidden border-y border-white/10 py-4 my-2" aria-hidden="true">
      <div
        className="flex gap-12 w-max"
        style={{ animation: "ticker 32s linear infinite" }}
      >
        {[...TECHS, ...TECHS].map((t, i) => (
          <span key={i} className="font-mono text-gray-500 whitespace-nowrap text-sm">
            <span className="text-teal-400">◆ </span>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}