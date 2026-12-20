import { Container, Nav, Navbar } from "react-bootstrap";

const links = ["Home", "Menu", "Gallery", "About", "Reservation"];

// This project has only the menu page, so the other links have no destination.
export default function SiteNavbar() {
  return (
    <Navbar expand="md" data-bs-theme="dark" className="site-navbar" sticky="top">
      <Container>
        <Navbar.Brand href="#">Maison Bordeaux</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto" activeKey="Menu">
            {links.map((link) => (
              <Nav.Link key={link} href="#" eventKey={link} disabled={link !== "Menu"}>
                {link}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
