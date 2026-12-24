import { Container } from "react-bootstrap";

export default function PageHero({ title, text }) {
  return (
    <header className="page-hero d-flex align-items-end text-center">
      <Container className="pb-5">
        <h1 className="display-1">{title}</h1>
        <p className="lead mb-0">{text}</p>
      </Container>
    </header>
  );
}
