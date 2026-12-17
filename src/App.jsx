import { BrowserRouter, Routes, Route } from "react-router-dom";
import SmoothScroll from "./components/SmoothScroll";
import MobileWhatsApp from "./components/MobileWhatsApp";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Work from "./pages/Work";
import Designs from "./pages/Designs";
import Studio from "./pages/Studio";
import Contact from "./pages/Contact";
import ShreePhotoStudio from "./pages/ShreePhotoStudio";

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <ScrollToTop />

      <MobileWhatsApp />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/shree-photo-studio" element={<ShreePhotoStudio />} />
        <Route path="/designs" element={<Designs />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}