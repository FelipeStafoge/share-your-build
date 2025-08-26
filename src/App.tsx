import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./modules/Home";
import Profile from "./modules/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route key={"HomeKey"} path="/" element={<Home />} />
        <Route key={"ProfileKey"} path="/:id/detail" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
