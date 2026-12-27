import "./globals.css";
export const metadata = {
  title: "Stephen Scott, M.Ed. | Instructional Design, Literacy & Assessment",
  description: "Professional portfolio of Stephen Scott: instructional design, ELA curriculum and assessment development, digital accessibility, higher education, and faculty coaching."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

