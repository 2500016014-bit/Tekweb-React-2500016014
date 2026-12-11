function About() {
  const bio =
    "Halo! Saya mahasiswa Sistem Informasi yang memiliki minat pada bidang jaringan. Saya suka mempelajari bagaimana jaringan interner berjalan dan saling terhubung, cara kerja protokol jaringan, pengelolaan alamat IP hingga dasar keaamanan jaringan. Saya terus mengasah keterampilan melalui praktik konfigurasi jaringan serta siap berkembang dan berkontribusi dalam tim network engineering.";

  const skills = [
    "Troubleshooting",
    "Fiber Optic",
    "Layanan Jaringan",
    "Switching",
    "Keaamanan Jaringan",
  ];

  return (
    <section className="profil-section">
      <h2>Tentang Saya</h2>
      <p className="bio">{bio}</p>

      <h3>Skills ({skills.length})</h3>
      <ul className="skills-list">
        {skills.map((skill, index) => (
          <li key={index} className="skill-badge">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About;
