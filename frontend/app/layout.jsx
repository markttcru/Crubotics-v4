export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{fontFamily: 'ui-sans-serif', margin: 0}}>
        <main style={{padding: 16}}>{children}</main>
      </body>
    </html>
  );
}
