import useFetch from "../hooks/useFetch.js";
import ProjectCard from "../components/ProjectCard.jsx";
import "../styles/Projects.css";

export default function Projects() {
  const { data, isLoading, error } = useFetch(
    "https://api.github.com/users/YOUR_GITHUB_USERNAME/repos"
  );

  if (isLoading) return <main><p>Loading projects...</p></main>;
  if (error) return <main><p>Error: {error}</p></main>;

  return (
    <main>
      <h1>Projects</h1>
      <div className="projects-grid">
        {data.map((repo) => (
          <ProjectCard key={repo.id} repo={repo} />
        ))}
      </div>
    </main>
  );
}
