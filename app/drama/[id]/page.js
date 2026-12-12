
const dramas = {
  "1": {
    title: "Reborn",
    category: "Revenge",
    description: "A powerful story of betrayal, revenge and a second chance at life."
  },
  "2": {
    title: "Love After Betrayal",
    category: "Romance",
    description: "A love story filled with secrets, heartbreak and unexpected turns."
  },
  "3": {
    title: "The Hidden Truth",
    category: "Mystery",
    description: "Nothing is as it seems. Discover the truth behind the mystery."
  },
  "4": {
    title: "The Last Promise",
    category: "Drama",
    description: "A promise that changes everything."
  }
};

export default async function DramaPage({ params }) {
  const { id } = await params;
  const drama = dramas[id];

  if (!drama) {
    return <main style={{ padding: 30, color: "white" }}>Drama not found.</main>;
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#090909",
      color: "white",
      padding: 20
    }}>
      <a href="/" style={{ color: "#e50914", textDecoration: "none" }}>
        ← Back to DENSHORT
      </a>

      <h1 style={{ marginTop: 35, fontSize: 30 }}>{drama.title}</h1>
      <p style={{ color: "#e50914", marginTop: 10 }}>{drama.category}</p>

      <p style={{ color: "#bbb", marginTop: 20, lineHeight: 1.7 }}>
        {drama.description}
      </p>

      <button style={{
        marginTop: 25,
        padding: "13px 25px",
        background: "#e50914",
        color: "white",
        border: "none",
        borderRadius: 5
      }}>
        Play Episode 1
      </button>
    </main>
  );
    }
