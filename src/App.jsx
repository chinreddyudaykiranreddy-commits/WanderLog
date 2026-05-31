import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Explore from "./pages/Explore";
import CountryDetail from "./pages/CountryDetail";
import ProtectedRoute from "./routes/ProtectedRoute";
import BucketList from "./pages/BucketList";
import Visited from "./pages/Visited";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/explore"
          element={
            <ProtectedRoute>
              <Explore />
            </ProtectedRoute>
          }
        />

        <Route
          path="/country/:code"
          element={
            <ProtectedRoute>
              <CountryDetail />
            </ProtectedRoute>
          }
        />
        <Route
  path="/bucket-list"
  element={
    <ProtectedRoute>
      <BucketList />
    </ProtectedRoute>
  }
/>

<Route
  path="/visited"
  element={
    <ProtectedRoute>
      <Visited />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;