// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Praveen. All rights reserved.</p>
        {/* <p className="footer-small">Built with Next.js & TypeScript.</p> */}
      </div>
    </footer>
  );
}
