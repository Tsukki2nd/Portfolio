import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>{site.city}</span>
        <a href="#top" className="link-muted">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
