import proyek1Img from '../assets/Fiber optic.jpeg'
import proyek2Img from '../assets/Instalasi.jpeg'
import proyek3Img from '../assets/Keamanan.jpeg'

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Fiber optic",
      description: "Proses mencari kabel putus, melakukan splicing",
      tech: "Splicer",
      image: proyek1Img,
      demoUrl: "https://github.com/username/proyek-1",
    },
    {
      id: 2,
      title: "Instalasi jaringan",
      description: "Menarik kabel optic, memasang jalur kabel agar rapi, dan menempatkan router",
      tech: "OPM, OTDR, Router",
      image: proyek2Img,
      demoUrl: "https://github.com/username/proyek-2",
    },
    {
      id: 3,
      title: "Keamanan server",
      description: "Proses memeriksa, menguji, untuk melindungi data dan layanan dari serangan Cyber",
      tech: "Firewalld, SSh Key, UFW",
      image: proyek3Img,
      demoUrl: null,
    },
  ];

  return (
    <section className="profil-section profil-projects">
      <h2>Proyek & Karya</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.id} className="project-card">
            <img
              src={project.image}
              alt={`Preview ${project.title}`}
              className="project-image"
            />
            <h3>{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            <p className="project-tech">Teknologi: {project.tech}</p>
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Lihat Proyek
              </a>
            ) : (
              <span className="project-wip">Dalam Pengembangan</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
