import { Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Dashboard from "./pages/Dashboard";
import PasteCode from "./pages/PasteCode";
import UploadFile from "./pages/UploadFile";
import ReviewHistory from "./pages/Review";
import Profile from "./pages/Profile";
import ProtectedRoute from "./ProtectedRoute";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
      <Route path="/paste-code"element={<ProtectedRoute><PasteCode /> </ProtectedRoute>}/>
      <Route path="/upload-file" element={<ProtectedRoute><UploadFile/></ProtectedRoute>}/>
      <Route path="/history"element={<ProtectedRoute><ReviewHistory/></ProtectedRoute>}/>
      <Route path="/profile"element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
    </Routes>
  );
}

export default App;