import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "32px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          border: "1px solid var(--ink)",
          background: "var(--paper-card)",
          padding: "36px 44px",
          boxShadow: "7px 7px 0 var(--ink-12)",
          maxWidth: "440px",
          width: "100%",
        }}
      >
        <div
          style={{
            fontSize: "10px",
            letterSpacing: "0.18em",
            color: "var(--ink-46)",
            marginBottom: "10px",
          }}
        >
          CHISA.FYI · ERROR 404
        </div>
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "34px",
            marginBottom: "12px",
          }}
        >
          Sheet Not Found
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "13px",
            color: "var(--ink-70)",
            marginBottom: "22px",
            lineHeight: 1.7,
          }}
        >
          The requested page does not exist in this archive.
        </p>
        <Link href="/" className="print-btn print-btn--fill">
          RETURN TO CHISA.FYI ↗
        </Link>
      </div>
    </main>
  );
}
