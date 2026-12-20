import { Alert, Col, Row } from "react-bootstrap";
import DishCard from "./DishCard.jsx";

export default function DishGrid({ items, selectedNames, onToggle }) {
  if (items.length === 0) {
    return <Alert variant="light">Nothing matches your search. Try another word or category.</Alert>;
  }

  return (
    <Row xs={1} sm={2} lg={3} className="g-4">
      {items.map((item) => (
        <Col key={item.name}>
          <DishCard item={item} isSelected={selectedNames.includes(item.name)} onToggle={onToggle} />
        </Col>
      ))}
    </Row>
  );
}
