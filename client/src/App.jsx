import "./App.css";
import Home from "./pages/Home/index.jsx";
import Notes from "./pages/Notes/index.jsx";
import Register from "./pages/Register/index.jsx";
import Login from "./pages/Login/index.jsx";
import Navbar from "./components/Navbar.jsx";
import PrivateRoutes from "./utils/PrivateRoutes.jsx";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/auth.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CreateNote from "./pages/CreateNote/index.jsx";
import UpdateNote from "./pages/UpdateNote/index.jsx";

function App() {
  const { user } = useAuth();
  return (
    <>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/register"
          element={user ? <Navigate to="/" /> : <Register />}
        />
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
        <Route element={<PrivateRoutes />}>
          <Route path="/notes" element={<Notes />} />
          <Route path="/notes/create" element={<CreateNote />} />
          <Route path="/notes/update/:id" element={<UpdateNote />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
