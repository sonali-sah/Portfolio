const skills = [
  "React", "Node.js", "Express.js", "MongoDB",
  "JavaScript", "TypeScript", "TailwindCSS",
  "REST APIs", "Git & GitHub"
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900 text-center px-4">
      <h2 className="text-4xl font-bold mb-10 text-gray-900 dark:text-white">Skills</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {skills.map((skill, i) => (
          <div key={i} className="px-5 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl shadow-lg hover:scale-105 transform transition">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
