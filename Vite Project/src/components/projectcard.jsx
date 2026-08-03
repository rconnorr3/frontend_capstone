export default function ProjectCard({ repo }) {
  return (
    <div className="project-card">
      <h3>{repo.name}</h3>
      <p>{repo.description || "No description available"}</p>
      <a href={repo.html_url} target="_blank" rel="noreferrer">
        View on GitHub
      </a>
    </div>
  );
}
