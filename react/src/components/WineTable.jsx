import { Container, Table } from "react-bootstrap";
import { wines } from "../data/menu.js";

export default function WineTable() {
  return (
    <section className="wines py-5">
      <Container className="py-4">
        <h2 className="display-5 mb-4">Wine by the glass</h2>
        <Table responsive data-bs-theme="dark">
          <thead>
            <tr>
              <th scope="col">Wine</th>
              <th scope="col">Region</th>
              <th scope="col">Glass</th>
              <th scope="col">Bottle</th>
            </tr>
          </thead>
          <tbody>
            {wines.map((wine) => (
              <tr key={wine.name}>
                <th scope="row">{wine.name}</th>
                <td>{wine.region}</td>
                <td>€{wine.glass}</td>
                <td>€{wine.bottle}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
    </section>
  );
}
