export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>&copy; {year} EduPortal E-Learning. All rights reserved. | 24071A05J7</p>
    </footer>
  );
}
