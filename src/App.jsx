import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Shop from "./Pages/Shop"

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        
        <Route path="/Shop" element={<Shop />} />
        <Route path="/" element={<Home />} />
        {/* add About & Contact pages */}
      </Routes>
    </Router>
  );
}

export default App;
