import { useState } from "react";
import "./App.css";
import Sidebar from "./components/sidebar/Sidebar";
import Body from "./components/Body/Body";
import Header from "./components/header/Header";

const BASE_URL = import.meta.env.VITE_BASE_URL

function App() {
  const [search, setSearch] = useState("");
  const [personaje, setPersonaje] = useState(null);
  const handleSearch = () => {
    async function consultarPersonaje() {
      const response = await fetch(
        `${BASE_URL}${search}`,
      );
      const data = await response.json();
      setPersonaje(data);
      console.log(data);
    }
    consultarPersonaje(search);
  };

  return (
    <main className="Main">
      <Header
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
      />
      <div className="Main-content">
        <Sidebar />
        <Body personaje={personaje} />
      </div>
    </main>
  );
}

export default App;
