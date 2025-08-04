import { Suspense } from "react";
import { useRoutes, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import ClassDetail from "./components/ClassDetail";
import NotFound from "./pages/NotFound";
import routes from "tempo-routes";

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<p>Loading...</p>}>
        <>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/404" element={<NotFound />} />

            {/* Teacher Routes */}
            <Route
              path="/teacher/dashboard"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <TeacherDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/class/:id"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <ClassDetail isTeacher={true} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/class/:id/assignments"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <ClassDetail isTeacher={true} defaultTab="assignments" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/class/:id/attendance"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <ClassDetail isTeacher={true} defaultTab="attendance" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/class/:id/materials"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <ClassDetail isTeacher={true} defaultTab="materials" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/class/:id/quiz"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <ClassDetail isTeacher={true} defaultTab="polls" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/profile"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                      <h1 className="text-2xl font-bold mb-4">Teacher Profile</h1>
                      <p className="text-muted-foreground">Profile management coming soon</p>
                    </div>
                  </div>
                </ProtectedRoute>
              }
            />

            {/* Student Routes */}
            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute requiredRole="student">
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/class/:id"
              element={
                <ProtectedRoute requiredRole="student">
                  <ClassDetail isTeacher={false} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/class/:id/materials"
              element={
                <ProtectedRoute requiredRole="student">
                  <ClassDetail isTeacher={false} defaultTab="materials" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/class/:id/assignments"
              element={
                <ProtectedRoute requiredRole="student">
                  <ClassDetail isTeacher={false} defaultTab="assignments" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/class/:id/quiz"
              element={
                <ProtectedRoute requiredRole="student">
                  <ClassDetail isTeacher={false} defaultTab="polls" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/profile"
              element={
                <ProtectedRoute requiredRole="student">
                  <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                      <h1 className="text-2xl font-bold mb-4">Student Profile</h1>
                      <p className="text-muted-foreground">Profile management coming soon</p>
                    </div>
                  </div>
                </ProtectedRoute>
              }
            />

            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
          {import.meta.env.VITE_TEMPO === "true" && useRoutes(routes)}
        </>
      </Suspense>
    </AuthProvider>
  );
}

export default App;
