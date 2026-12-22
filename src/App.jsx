import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DetailNews from "./pages/DetailNews";
import DetailRoom from "./pages/DetailRoom";
import ProtectedRoute from "./components/ProtectedRoute";
import RoomsAdmin from "./pages/RoomsAdmin";
import NewsAdmin from "./admin/NewsAdmin";
import GalleryAdmin from "./pages/GalleryAdmin";
import LoginAdmin from "./pages/LoginAdmin";
import FinanceAdmin from "./pages/FinanceAdmin";
import ReservationsAdmin from "./pages/ReservationsAdmin";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/news/:id" element={<DetailNews />} />

      <Route path="/room/:id" element={<DetailRoom />} />

      <Route
        path="/admin/rooms"
        element={
          <ProtectedRoute>
            <RoomsAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/news"
        element={
          <ProtectedRoute>
            <NewsAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/gallery"
        element={
          <ProtectedRoute>
            <GalleryAdmin />
          </ProtectedRoute>
        }
      />

      <Route path="/admin/login"element={<LoginAdmin />} />
      <Route
        path="/admin/finance"
        element={
          <ProtectedRoute>
            <FinanceAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/reservations"
        element={
          <ProtectedRoute>
            <ReservationsAdmin />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;