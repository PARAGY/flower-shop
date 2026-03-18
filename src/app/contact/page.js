export default function Contact() {
  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1 style={{ color: "#b8965a" }}>Contact Us</h1>

      <form style={{
        maxWidth: "400px",
        margin: "20px auto",
        display: "flex",
        flexDirection: "column",
        gap: "10px"
      }}>
        <input placeholder="Your Name" style={{ padding: "10px" }} />
        <input placeholder="Email" style={{ padding: "10px" }} />
        <textarea placeholder="Order details..." style={{ padding: "10px" }} />

        <button style={{
          padding: "10px",
          background: "#e8b4b8",
          border: "none"
        }}>
          Send Inquiry
        </button>
      </form>

      <p> San Luis Obispo, CA</p>
      <p> 1-day advance notice required</p>
    </div>
  );
}