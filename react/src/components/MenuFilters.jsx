import { Col, Form, Nav, Row } from "react-bootstrap";
import { categories } from "../data/menu.js";

export default function MenuFilters({ category, search, onCategoryChange, onSearchChange }) {
  return (
    <Row className="g-3 align-items-end justify-content-between mb-4">
      <Col lg="auto">
        <Nav variant="pills" activeKey={category} onSelect={onCategoryChange} aria-label="Filter by category">
          {categories.map((name) => (
            <Nav.Item key={name}>
              <Nav.Link as="button" type="button" eventKey={name}>
                {name}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav>
      </Col>
      <Col md={6} lg={4}>
        <Form.Group controlId="search">
          <Form.Label>Search the menu</Form.Label>
          <Form.Control
            type="search"
            placeholder="For example: salmon"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </Form.Group>
      </Col>
    </Row>
  );
}
