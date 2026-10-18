import { useState } from "react";
import "./App.css";
import Sidebar from "./components/sidebar/Sidebar";
import Body from "./components/Body/Body";
import Header from "./components/header/Header";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="Main">
      <Header />
      <div className="Main-content">
        <Sidebar />
        <Body />
      </div>
    </main>
  );
}

export default App;
