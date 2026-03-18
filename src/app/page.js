import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "30px", textAlign: "center" }}>

      <h1 style={{ fontSize: "36px", color: "#b8965a" }}>
        Fresh Flowers for Every Occasion 🌸
      </h1>

      <p style={{ maxWidth: "500px", margin: "10px auto" }}>
        Handcrafted bouquets in San Luis Obispo. Perfect for gifts,
        events, restaurants, and special moments.
      </p>

      <Link href="/shop">
        <button style={{
          marginTop: "15px",
          padding: "10px 20px",
          background: "#e8b4b8",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}>
          Shop Now
        </button>
      </Link>

      <div style={{
        marginTop: "30px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "15px"
      }}>
        <img src="/images/bouquet1.webp" alt="pink rose bouquet" style={{ width: "100%", borderRadius: "10px" }} />
        <img src="/images/bouquet5.webp" alt="colorful flower arrangement" style={{ width: "100%", borderRadius: "10px" }} />
        <img src="/images/bouquet6.webp" alt="fresh flowers with note" style={{ width: "100%", borderRadius: "10px" }} />
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>Our Services</h2>
        <p>Small Bouquet – $40 + $5 shipping</p>
        <p>Large Bouquet – $60 delivery / $55 pickup</p>
        <p>Premium Flowers – Custom pricing</p>

        <p style={{ marginTop: "10px" }}>
          Same-day delivery available (+$20). 1-day notice preferred.
        </p>
      </div>

    </main>
  );
}