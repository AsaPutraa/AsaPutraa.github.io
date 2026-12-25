import { portfolio } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© 2026 {portfolio.personal.name}</p>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
