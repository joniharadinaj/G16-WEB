import { Container } from "react-bootstrap";

export default function SiteFooter() {
  return (
    <footer className="site-footer py-5">
      <Container>
        <p className="h2">Maison Bordeaux</p>
        <p className="mb-0">
          © {new Date().getFullYear()} Maison Bordeaux. A student project by Group 16, University of Prishtina.
        </p>
      </Container>
    </footer>
  );
}
