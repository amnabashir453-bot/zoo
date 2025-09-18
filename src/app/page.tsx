export default function Home() {
  return (
    <div style={{
      fontFamily: "Segoe UI, sans-serif",
      minHeight: "100vh",
      background: "linear-gradient(135deg,#2563eb,#9333ea)",
      color: "#fff",
      display: "flex",
      flexDirection: "column"
    }}>
      {/* Header */}
      <header style={{
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "rgba(0,0,0,0.2)"
      }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: "bold" }}>Eventify 🎟️</h1>
        <nav>
          <a href="/" style={{ margin: "0 15px", color: "#fff", textDecoration: "none", fontWeight: "bold" }}>Home</a>
          <a href="/about" style={{ margin: "0 15px", color: "#fff", textDecoration: "none", fontWeight: "bold" }}>About</a>
          <a href="/contact" style={{ margin: "0 15px", color: "#fff", textDecoration: "none", fontWeight: "bold" }}>Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={{ textAlign: "center", padding: "60px 20px" }}>
        <h2 style={{ fontSize: "3rem", fontWeight: "bold", marginBottom: "20px" }}>
          Discover & Book Local Events Near You
        </h2>
        <p style={{ fontSize: "1.2rem", marginBottom: "30px", maxWidth: "700px", marginInline: "auto" }}>
          Your one-stop platform to explore concerts, sports, workshops, and more. Book tickets easily and never miss out on the fun!  
        </p>
        <a href="#events" style={{
          background: "#22c55e",
          padding: "15px 30px",
          borderRadius: "10px",
          color: "#fff",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: "1.1rem",
          boxShadow: "0 4px 15px rgba(0,0,0,0.3)"
        }}>Book Now</a>

        <div style={{ marginTop: "40px" }}>
          <img src="/hero-event.jpg" alt="Event Hero" style={{
            width: "85%",
            maxWidth: "900px",
            borderRadius: "15px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.5)"
          }} />
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section id="events" style={{ padding: "60px 20px", background: "#f9fafb", color: "#222" }}>
        <h2 style={{ textAlign: "center", fontSize: "2.5rem", color: "#9333ea", marginBottom: "40px" }}>
          Upcoming Events
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "25px",
          maxWidth: "1100px",
          margin: "0 auto"
        }}>
          {/* Event Card 1 */}
          <div style={{
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            overflow: "hidden"
          }}>
            <img src="/event1.jpg" alt="Concert" style={{ width: "100%", height: "200px", objectFit: "cover" }} />
            <div style={{ padding: "20px" }}>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "10px", color: "#2563eb" }}>Live Concert Night</h3>
              <p style={{ marginBottom: "15px" }}>Enjoy an electrifying night with top artists in town.</p>
              <button style={{
                background: "#2563eb",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}>Get Ticket</button>
            </div>
          </div>

          {/* Event Card 2 */}
          <div style={{
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            overflow: "hidden"
          }}>
            <img src="/event2.jpg" alt="Workshop" style={{ width: "100%", height: "200px", objectFit: "cover" }} />
            <div style={{ padding: "20px" }}>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "10px", color: "#9333ea" }}>Startup Workshop</h3>
              <p style={{ marginBottom: "15px" }}>Learn business skills from successful entrepreneurs.</p>
              <button style={{
                background: "#9333ea",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}>Get Ticket</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "25px", background: "#111", color: "#fff" }}>
        <p>© 2025 Eventify | Local Events Ticketing Platform</p>
      </footer>
    </div>
  );
}
