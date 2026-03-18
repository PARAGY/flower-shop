export default function Shop() {
  const items = [
    {
      name: "Small Bouquet",
      price: "$40 + $5 shipping",
      img: "/images/bouquet2.webp",
      desc: "Mason jar with fresh flowers & note",
    },
    {
      name: "Large Bouquet",
      price: "$60 delivery / $55 pickup",
      img: "/images/bouquet3.webp",
      desc: "Elegant vase with premium flowers",
    },
    {
      name: "Premium Arrangement",
      price: "Custom pricing",
      img: "/images/bouquet4.webp",
      desc: "Luxury flowers like peonies",
    },
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ textAlign: "center", color: "#b8965a" }}>
        Our Collection 
      </h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>
        {items.map((item, i) => (
          <div key={i} style={{
            background: "#fff",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}>
            <img src={item.img} alt={item.name} style={{
              width: "100%",
              height: "200px",
              objectFit: "cover"
            }} />

            <div style={{ padding: "15px" }}>
              <h3>{item.name}</h3>
              <p style={{ color: "#b8965a", fontWeight: "bold" }}>
                {item.price}
              </p>
              <p style={{ fontSize: "14px" }}>{item.desc}</p>

              <button style={{
                marginTop: "10px",
                width: "100%",
                padding: "10px",
                background: "#e8b4b8",
                border: "none",
                borderRadius: "6px"
              }}>
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}