import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import BrowseItems from "./pages/BrowseItems";
import ItemDetails from "./pages/ItemDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/report" element={<ReportItem />} />
        <Route path="/browse" element={<BrowseItems />} />
        <Route path="/items/:id" element={<ItemDetails />} />
        <Route path="*" element={<main className="page-container"><h1>Page not found</h1></main>} />
      </Routes>
    </BrowserRouter>
  );
}
