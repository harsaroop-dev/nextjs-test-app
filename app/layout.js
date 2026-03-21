export const metadata = {
  title: "Better Vercel Test",
  description: "Testing stateful Next.js deployments",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
