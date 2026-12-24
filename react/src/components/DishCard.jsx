import { Badge, Button, Card } from "react-bootstrap";

export default function DishCard({ item, isSelected, onToggle }) {
  const { name, category, price, image, vegetarian, description } = item;

  return (
    <Card className="h-100">
      <Card.Img variant="top" src={`/menu/${image}.webp`} alt={name} width="800" height="600" loading="lazy" />
      <Card.Body className="d-flex flex-column align-items-start">
        <div className="d-flex justify-content-between align-items-baseline w-100">
          <Card.Title as="h3">{name}</Card.Title>
          <span>€{price}</span>
        </div>
        <Card.Text>{description}</Card.Text>
        {vegetarian && category !== "Cocktails" && (
          <Badge bg="success" className="mb-3 fw-normal">
            Vegetarian
          </Badge>
        )}
        <Button
          className="mt-auto"
          variant={isSelected ? "light" : "outline-light"}
          aria-pressed={isSelected}
          aria-label={`Select ${name}`}
          onClick={() => onToggle(name)}
        >
          {isSelected ? "Selected" : "Select"}
        </Button>
      </Card.Body>
    </Card>
  );
}
