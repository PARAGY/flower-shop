import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "SLO Flower Shop",
  description: "Fresh flowers in San Luis Obispo",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body style={{ margin: 0, fontFamily: "Arial", background: "#fdf6f0" }}>

        <nav style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "15px 20px",
          background: "#fff",
          borderBottom: "1px solid #eee"
        }}>
          <h2 style={{ color: "#b8965a" }}>SLO Flower Shop</h2>

          <div>
            <Link href="/">Home</Link>{" "}
            <Link href="/shop">Shop</Link>{" "}
            <Link href="/contact">Contact</Link>
          </div>
        </nav>

        {children}

        <footer style={{
          textAlign: "center",
          padding: "20px",
          marginTop: "40px",
          background: "#fff"
        }}>
          <p>© 2026 SLO Flower Shop</p>
        </footer>

      </body>
    </html>
  );
}