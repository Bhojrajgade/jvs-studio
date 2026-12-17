import { BrowserRouter, Routes, Route } from "react-router-dom";
import SmoothScroll from "./components/SmoothScroll";
import MobileWhatsApp from "./components/MobileWhatsApp";

import Home from "./pages/Home";
import Work from "./pages/Work";
import Designs from "./pages/Designs";
import Studio from "./pages/Studio";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />

      <MobileWhatsApp />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/designs" element={<Designs />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}