function ProjectCard({ project }) {
return (
<article className="card">
<h3>{project.name}</h3>
<p>{project.description}</p>
<p className="skills">{project.skills}</p>
<a href={project.link} target="_blank" rel="noreferrer">View project</a>
</article>
);
}

export default ProjectCard;