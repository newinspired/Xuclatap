import { Routes, Route } from "react-router-dom";
import Home from "./pages/home.jsx";
import History from "./pages/History.jsx";
import Library from "./pages/Library.jsx";
import Contact from "./pages/contact.jsx";
import Header from "./components/header.jsx";

function App() {
  return (
    <>

    <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/histoire" element={<History />} />
        <Route path="/bibliotheque" element={<Library />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
