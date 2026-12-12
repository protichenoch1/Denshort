
const dramas = [
  { title: "Reborn", category: "Revenge", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600" },
  { title: "Love After Betrayal", category: "Romance", image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600" },
  { title: "The Hidden Truth", category: "Mystery", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600" },
  { title: "The Last Promise", category: "Drama", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600" },
];

export default function Home() {
  return (
    <main className="home">
      <header className="header">
        <h1>DENSHORT</h1>
        <button className="menu">☰</button>
      </header>

      <section className="hero">
        <div>
          <span className="tag">WELCOME TO DENSHORT</span>
          <h2>Stories that keep you watching.</h2>
          <p>Discover exciting short dramas, romance, revenge and more.</p>
          <button className="watch">Explore Dramas</button>
        </div>
      </section>

      <section className="categories">
        {["All", "Romance", "Revenge", "Drama", "Mystery"].map(item => (
          <button key={item}>{item}</button>
        ))}
      </section>

      <section className="section">
        <h2>Trending Now</h2>
        <div className="drama-grid">
          {dramas.map((drama, index) => (
            <article className="drama-card" key={index}>
              <img src={drama.image} alt={drama.title} />
              <div className="drama-info">
                <h3>{drama.title}</h3>
                <p>{drama.category}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Top 10 Dramas</h2>
        <p className="muted">Discover the most popular stories on DENSHORT.</p>
      </section>

      <nav className="bottom-nav">
        <a href="/">⌂<span>Home</span></a>
        <a href="#">◉<span>Discover</span></a>
        <a href="#">▣<span>Library</span></a>
        <a href="#">♙<span>Profile</span></a>
      </nav>
    </main>
  );
}
