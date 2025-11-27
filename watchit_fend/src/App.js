import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./pages/page.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LoginPage from "./pages/login.js";
import RegisterPage from "./pages/register.js";
import Homepage from "./pages/home.js";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
      <div className="App">
        <ToastContainer />
      </div>
    </BrowserRouter>
  );
}

export default App;
