export const metadata = {
  title: "OroExpress Legal",
  description: "Información legal y política de privacidad",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}