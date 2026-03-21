export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div
      style={{
        fontFamily: "sans-serif",
        padding: "40px",
        textAlign: "center",
        backgroundColor: "#0f172a",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h1>Better Vercel: Next.js Test Successful 🚀</h1>
      <p style={{ color: "#94a3b8" }}>
        This page is being rendered by a stateful Docker container.
      </p>

      <div
        style={{
          marginTop: "40px",
          padding: "24px",
          border: "1px solid #334155",
          borderRadius: "8px",
          display: "inline-block",
          backgroundColor: "#1e293b",
        }}
      >
        <p
          style={{ margin: "0 0 8px 0", color: "#3b82f6", fontWeight: "bold" }}
        >
          Live Server Compute Test
        </p>
        <p style={{ margin: 0, fontSize: "1.2rem", fontFamily: "monospace" }}>
          {new Date().toISOString()}
        </p>
        <p
          style={{
            margin: "12px 0 0 0",
            fontSize: "0.85rem",
            color: "#64748b",
          }}
        >
          Refresh the page. If the timestamp changes, SSR is working.
        </p>
      </div>
    </div>
  );
}
