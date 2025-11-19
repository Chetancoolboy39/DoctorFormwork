import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./component/NavBar";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import image from "./assets/logo2.png";
import Home from "./component/Home";
import About from "./component/About";
import Services from "./component/Services";
import Footer from "./component/Footer";
import ContactUs from "./component/ContactUs"; // Add this import

export interface NavBarProps {
  brandName: string;
  imagePath: string;
  navItem: ItemDetails[];
}

export interface ItemDetails {
  itemName: string;
  rouetPath: string;
}

const navItems: ItemDetails[] = [
  {
    itemName: "HOME",
    rouetPath: "/home",
  },
  {
    itemName: "SERVICES",
    rouetPath: "/services",
  },
  {
    itemName: "ABOUT",
    rouetPath: "/about",
  },
];
function App() {
  return (
    <>
      <Router>
        <div className="custom-padding">
          <div className="pt-1">
            <NavBar
              brandName="Doctor Formworks"
              imagePath={image}
              navItem={navItems}
            />
          </div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/index.html" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactUs />} />{" "}
            {/* Add this line */}
          </Routes>
        </div>
        <div>
          <Footer />
        </div>
      </Router>
    </>
  );
}

export default App;
