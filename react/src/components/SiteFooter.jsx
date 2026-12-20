import { Container } from "react-bootstrap";

export default function SiteFooter() {
  return (
    <footer className="site-footer py-5">
      <p className="wordmark ember-text" aria-hidden="true">
        Maison Bordeaux
      </p>
      <Container>
        <p className="mb-0">
          © {new Date().getFullYear()} Maison Bordeaux. A student project by Group 16, University of Prishtina.
        </p>
      </Container>
    </footer>
  );
}
