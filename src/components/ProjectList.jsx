function ProjectList({ projects }) {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <img
          className="project-list__image"
          src={project.img}
          alt={project.category}
          key={`${project.img}-${index}`}
        />
      ))}
    </div>
  );
}

export default ProjectList;
