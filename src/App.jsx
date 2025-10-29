import "./App.css";
import Carouselex from "./component/Carousel";
import ControlledCarousel from "./component/ControlledCarousel";
import NavbarEx from "./component/Navbar";
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import AllLessons from "./pages/AllLessons";
import CompletedLessons from "./pages/CompletedLessons";
import LessonsDetail from "./pages/LessonsDetail";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/allLessons" element={<AllLessons />} />
          <Route path="/ComletedLessons" element={<CompletedLessons />} />
          <Route path="/lesson/:id" element={<LessonsDetail />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
