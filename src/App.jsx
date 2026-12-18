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

        <Route
          path="/work/shree-photo-studio"
          element={<ShreePhotoStudio />}
        />

        <Route path="/designs" element={<Designs />} />

        <Route
          path="/designs/ember-oak"
          element={
            <iframe
              src="/demos/ember-oak/index.html"
              title="EMBER & OAK Restaurant Demo"
              style={{
                width: "100%",
                height: "100vh",
                border: "0",
                display: "block",
              }}
            />
          }
        />

        <Route
          path="/designs/the-haven"
          element={
            <div
              style={{
                position: "fixed",
                inset: 0,
                width: "100vw",
                height: "100vh",
                background: "#000",
                overflow: "hidden",
                zIndex: 9999,
              }}
            >
              <iframe
                src="/demos/the-haven/index.html"
                title="THE HAVEN Hotel Demo"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  border: "0",
                  display: "block",
                }}
              />
            </div>
          }
        />

        <Route
          path="/designs/frame"
          element={
            <div
              style={{
                position: "fixed",
                inset: 0,
                width: "100vw",
                height: "100vh",
                background: "#090908",
                overflow: "hidden",
                zIndex: 9999,
              }}
            >
              <iframe
                src="/demos/frame/index.html"
                title="FRAME Photography Demo"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  border: "0",
                  display: "block",
                }}
              />
            </div>
          }
        />

        <Route path="/studio" element={<Studio />} />

        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}