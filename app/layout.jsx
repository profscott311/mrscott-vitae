import "./globals.css";
const title = "Stephen Scott | Instructional Designer, College English Instructor & Literacy Educator";
const description = "Explore Stephen Scott’s Canvas courses, faculty training, accessible learning design and literacy assessment work in North Carolina and beyond.";
export const metadata = {
  title, description, metadataBase: new URL("https://mrscott.education"),
  openGraph: { title, description, type: "website", images: [{ url: "/headshot.jpg", alt: "Stephen Scott" }] },
  twitter: { card: "summary", title, description, images: ["/headshot.jpg"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

