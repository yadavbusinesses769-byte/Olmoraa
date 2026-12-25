export const metadata = {
  title: "OLMORAA",
  description: "Smart gadgets",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f5f4f1" }}>
        {children}
      </body>
    </html>
  );
}
