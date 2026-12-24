import { Button, Container } from "react-bootstrap";

export default function SelectionBar({ items, onClear }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const names = items.map((item) => item.name).join(", ");

  return (
    <aside className="selection-bar sticky-bottom py-3" aria-label="Your selection">
      <Container className="d-flex align-items-center justify-content-between gap-3">
        <p className="mb-0" role="status">
          <strong>
            {items.length} selected, €{total}
          </strong>
          <span className="d-none d-md-inline ms-2">{names}</span>
        </p>
        <Button variant="outline-light" onClick={onClear}>
          Clear
        </Button>
      </Container>
    </aside>
  );
}
