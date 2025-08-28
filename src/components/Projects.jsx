const projects = [
  {
    title: "Inventory Management",
    description: "A full-stack MERN application to manage products, stock, and orders.",
    github: "https://github.com/sonali-sah/Inventri",
    live: "#",
  },
    {
    title: "OilMart",
    description: "A React front-end application to manage products, stock, and orders.",
    github: "https://github.com/sonali-sah/Andare",
    live: "https://andare-beta.vercel.app/",
  },
    {
    title: "EarthSun",
    description: "A full-stack web app using Node.js, Express, EJS, and MongoDB to manage student inquiries and consultancy services efficiently.",
    github: "https://github.com/sonali-sah/earthsun",
    live: "#",
  },
    {
    title: "ElectroShop",
    description: "A React front-end application to manage products, stock, and orders.",
    github: "https://github.com/sonali-sah/electroShop",
    live: "#",
  },
    {
    title: "Todo-App",
    description: "A simple and interactive Todo App built with React to manage tasks efficiently.",
    github: "https://github.com/sonali-sah/Todo-App",
    live: "",
  },    
  {
    title: "Blog Platform",
    description: "React + Node.js blog platform with authentication and CRUD operations.",
    github: "https://github.com/sonali-sah/Blog",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 text-center px-4 bg-gray-100 dark:bg-gray-800">
      <h2 className="text-4xl font-bold mb-10 text-gray-900 dark:text-white">Projects</h2>
      <div className="flex flex-wrap justify-center gap-8">
        {projects.map((p, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-2xl w-80 shadow-xl hover:scale-105 transition-transform">
            <h3 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-white">{p.title}</h3>
            <p className="mb-4 text-gray-700 dark:text-gray-300">{p.description}</p>
            <div className="flex justify-center gap-4">
              <a href={p.github} target="_blank" className="px-4 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition">GitHub</a>
              {p.live && <a href={p.live} target="_blank" className="px-4 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition">Live</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
