export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Real Test App</title>
        <meta name="description" content="Testing real deployment" />
      </head>
      <body>{children}</body>
    </html>
  );
}