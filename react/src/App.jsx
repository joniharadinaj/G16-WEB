import { useState } from "react";
import { Container } from "react-bootstrap";
import { menuItems } from "./data/menu.js";
import DishGrid from "./components/DishGrid.jsx";
import MenuFilters from "./components/MenuFilters.jsx";
import PageHero from "./components/PageHero.jsx";
import SelectionBar from "./components/SelectionBar.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteNavbar from "./components/SiteNavbar.jsx";
import WineTable from "./components/WineTable.jsx";

export default function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedNames, setSelectedNames] = useState([]);

  const searchText = search.trim().toLowerCase();
  const visibleItems = menuItems.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesSearch = `${item.name} ${item.description}`.toLowerCase().includes(searchText);
    return matchesCategory && matchesSearch;
  });
  const selectedItems = menuItems.filter((item) => selectedNames.includes(item.name));

  function toggleItem(name) {
    setSelectedNames((names) =>
      names.includes(name) ? names.filter((item) => item !== name) : [...names, name]
    );
  }

  return (
    <>
      <SiteNavbar />
      <main>
        <PageHero
          title="The menu"
          text="Short, seasonal, and made to share. Add the plates you like and see the total."
        />
        <Container as="section" className="py-5">
          <h2 className="visually-hidden">Dishes and cocktails</h2>
          <MenuFilters
            category={category}
            search={search}
            onCategoryChange={setCategory}
            onSearchChange={setSearch}
          />
          <DishGrid items={visibleItems} selectedNames={selectedNames} onToggle={toggleItem} />
        </Container>
        <WineTable />
      </main>
      {selectedItems.length > 0 && (
        <SelectionBar items={selectedItems} onClear={() => setSelectedNames([])} />
      )}
      <SiteFooter />
    </>
  );
}
