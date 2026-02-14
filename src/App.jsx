import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BookDetails from "./pages/BookDetails";
import AdvancedSearch from "./pages/AdvancedSearch";
import Header from "./components/header";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book/:workId" element={<BookDetails />} />
        <Route path="/advanced-search" element={<AdvancedSearch />} />
      </Routes>
    </BrowserRouter>
  );
}
