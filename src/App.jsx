import ProjectCard from "./ProjectCard";
import "./App.css";

const projects = [
{
name: "Allergy-Aware Prescription System",
description: "Capstone data mining project that finds drug and reaction patterns using association rules.",
skills: "R, Python, Data Mining, Association Rules",
link: "https://github.com/Annick-Irakoze/ADR-Data-Mining-Project"
},
{
name: "Tidy",
description: "Story-driven 2D isometric educational game, my Senior Project, published free on itch.io.",
skills: "Unity 6, C#",
link: "https://irakoze.itch.io/tidy"
},
{
name: "Esports Tournament Database",
description: "Database for esports teams and games, built with Java and MySQL.",
skills: "Java, MySQL, JDBC, SQL",
link: "https://github.com/Annick-Irakoze/esports-tournament-database"
},
{
name: "Health Connect",
description: "Android healthcare app class project.",
skills: "Android, Java",
link: "https://github.com/Annick-Irakoze/ORUhealthConnect"
}
];

function App() {
return (
<main>
<header>
<h1>Annick Irakoze</h1>
<p>Data Science | IT Support | Game Development</p>
<p>I enjoy building things and fixing things.</p>
<p>
<a href="https://github.com/Annick-Irakoze" target="_blank" rel="noreferrer">GitHub</a>
{" | "}
<a href="https://www.linkedin.com/in/annick-irakoze" target="_blank" rel="noreferrer">LinkedIn</a>
</p>
</header>

<section>
  <h2>Projects</h2>
  <div className="grid">
    {projects.map((project) => (
      <ProjectCard key={project.name} project={project} />
    ))}
  </div>
</section>

<footer>
  <p>irannick00@gmail.com</p>
</footer>
</main>
);
}

export default App;