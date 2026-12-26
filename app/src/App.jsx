import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./page/home";
import { About } from "./page/about";
import { Contacts } from "./page/contacts";
import { Courses } from "./page/courses";
import { Teachers } from "./page/teachers";
import "./page/style.css";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route path="about" element={<About />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="courses" element={<Courses />} />
          <Route path="teachers" element={<Teachers />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
