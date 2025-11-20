import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import SignUpPage from "./components/SignUpPage.jsx";
import SignInPage from "./components/SignInPage.jsx";
import StaffDashboard from "./pages/staff/StaffDashboard.jsx";
import StudentDashboard from "./pages/student/StudentDashboard.jsx";
import PostLoginRedirect from "./pages/PostLoginRedirect.jsx";
import QuickGuide from "./pages/QuickGuide.jsx";
import TokenTest from "./components/TokenTest.jsx";
import AccessDenied from "./pages/AccessDenied.jsx";
import { Toaster } from "sonner";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <>
      <Toaster position="top-center" richColors closeButton />
      <Navbar />
      <Routes>
      

        <Route path="/" element={<Home />} />
        <Route path="/sign-in/*" element={<SignInPage />} />
        <Route path="/sign-up/*" element={<SignUpPage />} />
        <Route path="/post-login" element={<PostLoginRedirect />} />
        <Route path="/student/dashboard" element={<ProtectedRoute role="student">
          <StudentDashboard />
           </ProtectedRoute>} />
        <Route path="/staff/dashboard" element={<ProtectedRoute>

          <StaffDashboard />
        </ProtectedRoute>} />
        <Route path="/token" element={<TokenTest />} />
        <Route path="/guide" element={<QuickGuide />} />
        <Route path="/access-denied" element={<AccessDenied />} />

        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
      <Footer />
      
    </>
  );
}
