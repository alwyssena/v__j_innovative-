import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/protection/protectedRoute";
import Login from "./components/login/login";
import  Registration from "./components/register/register";
import Homepage from "./components/homepage/homepage";

function App() {
  return (
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/register" element={<Registration />} />
    <Route path="/homepage" element={<ProtectedRoute><Homepage /></ProtectedRoute>} />
  </Routes>
  </BrowserRouter>
  );
}

export default App;
