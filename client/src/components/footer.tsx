export function Footer() {
  return (
    <footer 
      className="w-full py-3 text-center sticky bottom-0 z-40"
      style={{
        background: "linear-gradient(135deg, #020964, #003375)",
        borderTop: "3px solid rgba(255, 230, 0, 1)",
        backdropFilter: "blur(10px)"
      }}
      data-testid="footer"
    >
      <p 
        className="text-sm font-medium tracking-wide text-white"
        data-testid="text-footer"
      >
        MDRRMO Pio Duran File Inventory and Management System
      </p>
    </footer>
  );
}
