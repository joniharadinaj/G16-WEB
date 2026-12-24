import { Form, Nav } from "react-bootstrap";
import { categories, menuItems } from "../data/menu.js";

function countItems(category) {
  return category === "All" ? menuItems.length : menuItems.filter((item) => item.category === category).length;
}

export default function MenuFilters({ category, search, onCategoryChange, onSearchChange }) {
  return (
    <>
      <Nav
        className="categories justify-content-center"
        activeKey={category}
        onSelect={onCategoryChange}
        aria-label="Filter by category"
      >
        {categories.map((name) => (
          <Nav.Item key={name}>
            <Nav.Link as="button" type="button" eventKey={name}>
              <span>{name}</span>
              <sup>{countItems(name)}</sup>
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>
      <Form.Group controlId="search" className="search mx-auto my-5">
        <Form.Label>Search the menu</Form.Label>
        <Form.Control
          type="search"
          placeholder="For example: salmon"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </Form.Group>
    </>
  );
}
