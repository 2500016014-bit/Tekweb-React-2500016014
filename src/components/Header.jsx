import fotoProfil from '../assets/foto saya.jpeg'

function Header() {
  const nama = "Ilham kurnia zaky";
  const tagline = "Sistem informasi | Network Engineering";
  const siapKolaborasi = true;

  return (
    <header className="profil-header">
      <img
        src={fotoProfil}
        alt={`Foto profil ${nama}`}
        className="avatar"
      />
      <h1>{nama}</h1>
      <p className="tagline">{tagline}</p>
      {siapKolaborasi && (
        <span className="status-badge">Saya siap berkolaborasi</span>
      )}
    </header>
  );
}

export default Header;
