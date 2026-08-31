import { Routes, Route } from "react-router-dom";

// =========================================================
// PUBLIC PAGES
// =========================================================

import LandingPage from "../pages/public/LandingPage";
import About from "../pages/public/About";
import Features from "../pages/public/Features";
import HowItWorks from "../pages/public/HowItWorks";
import Contact from "../pages/public/Contact";
// =========================================================
// AUTH
// =========================================================

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import VerifyOTP from "../pages/auth/VerifyOTP";
import ForgotPassword from "../pages/auth/ForgotPassword";
import VerifyResetOTP from "../pages/auth/VerifyResetOTP";
import ResetPassword from "../pages/auth/ResetPassword";

// =========================================================
// STUDENT PAGES
// =========================================================

import StudentDashboard from "../pages/Student/StudentDashboard";
import Lessons from "../pages/Student/Lessons";
import LessonDetails from "../pages/Student/LessonDetails";
import Quizzes from "../pages/Student/Quizzes";
import Quiz from "../pages/Student/Quiz";
import QuizResult from "../pages/Student/QuizResult";
import AIQuiz from "../pages/Student/AIQuiz.jsx";
import Progress from "../pages/Student/Progress";
import WeakTopics from "../pages/Student/WeakTopics";
import Recommendations from "../pages/Student/Recommendations";
import AITutor from "../pages/Student/AITutor";
import StudentProfile from "../pages/Student/Profile";
import StudentSettings from "../pages/Student/Settings";

// =========================================================
// TEACHER PAGES
// =========================================================

import TeacherDashboard from "../pages/teacher/TeacherDashBoard";
import ManageLessons from "../pages/teacher/ManageLessons";
import CreateLesson from "../pages/teacher/CreateLesson";
import EditLesson from "../pages/teacher/Editlesson";
import ManageQuizzes from "../pages/teacher/ManageQuizzes";
import CreateQuiz from "../pages/teacher/CreateQuiz";
import EditQuiz from "../pages/teacher/EditQuiz";
import StudentRecords from "../pages/teacher/StudentRecords";
import StudentProgress from "../pages/teacher/StudentProgress";
import StudentReport from "../pages/teacher/StudentReport";
import TeacherProfile from "../pages/teacher/Profile";
import TeacherSettings from "../pages/teacher/Settings";

// =========================================================
// LAYOUTS
// =========================================================

import StudentLayout from "../layouts/StudentLayout";
import TeacherLayout from "../layouts/TeacherLayout";

// =========================================================
// ROUTE PROTECTION
// =========================================================

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

// =========================================================
// APP ROUTES
// =========================================================

const AppRoutes = () => {
  return (
    <Routes>

      {/* =====================================================
          PUBLIC PAGES
      ===================================================== */}

      <Route
        path="/"
        element={<LandingPage />}
      />

      <Route
        path="/about"
        element={<About />}
      />

      <Route
        path="/features"
        element={<Features />}
      />

      <Route
        path="/how-it-works"
        element={<HowItWorks />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />

      {/* =====================================================
          AUTH PAGES
      ===================================================== */}

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/verify-otp"
        element={<VerifyOTP />}
      />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/verify-reset-otp"
        element={<VerifyResetOTP />}
      />

      <Route
        path="/reset-password"
        element={<ResetPassword />}
      />

      {/* =====================================================
          PROTECTED ROUTES
      ===================================================== */}

      <Route element={<ProtectedRoute />}>

        {/* ===================================================
            STUDENT ROUTES
        =================================================== */}

        <Route
          element={
            <RoleRoute allowedRoles={["STUDENT"]} />
          }
        >

          {/* =================================================
              STUDENT LAYOUT
          ================================================= */}

          <Route
            path="/student"
            element={<StudentLayout />}
          >

            {/* =================================================
                DASHBOARD
            ================================================= */}

            <Route
              path="dashboard"
              element={<StudentDashboard />}
            />

            {/* =================================================
                LESSONS
            ================================================= */}

            <Route
              path="lessons"
              element={<Lessons />}
            />

            <Route
              path="lessons/:lessonId"
              element={<LessonDetails />}
            />

            {/* =================================================
                QUIZZES
            ================================================= */}

            <Route
              path="quizzes"
              element={<Quizzes />}
            />

            <Route
              path="quiz/:id"
              element={<Quiz />}
            />

            <Route
              path="quiz-result/:id"
              element={<QuizResult />}
            />

            {/* =================================================
                AI QUIZ
            ================================================= */}

            <Route
              path="ai-quiz"
              element={<AIQuiz />}
            />

            {/* =================================================
                PROGRESS
            ================================================= */}

            <Route
              path="progress"
              element={<Progress />}
            />

            {/* =================================================
                WEAK TOPICS
            ================================================= */}

            <Route
              path="weak-topics"
              element={<WeakTopics />}
            />

            {/* =================================================
                RECOMMENDATIONS
            ================================================= */}

            <Route
              path="recommendations"
              element={<Recommendations />}
            />

            {/* =================================================
                AI TUTOR
            ================================================= */}

            <Route
              path="ai-tutor"
              element={<AITutor />}
            />

            {/* =================================================
                PROFILE
            ================================================= */}

            <Route
              path="profile"
              element={<StudentProfile />}
            />

            {/* =================================================
                SETTINGS
            ================================================= */}

            <Route
              path="settings"
              element={<StudentSettings />}
            />

          </Route>

        </Route>

        {/* ===================================================
            TEACHER ROUTES
        =================================================== */}

        <Route
          element={
            <RoleRoute allowedRoles={["TEACHER"]} />
          }
        >

          {/* =================================================
              TEACHER LAYOUT
          ================================================= */}

          <Route
            path="/teacher"
            element={<TeacherLayout />}
          >

            {/* =================================================
                DASHBOARD
            ================================================= */}

            <Route
              path="dashboard"
              element={<TeacherDashboard />}
            />

            {/* =================================================
                LESSONS
            ================================================= */}

            <Route
              path="lessons"
              element={<ManageLessons />}
            />

            <Route
              path="lessons/create"
              element={<CreateLesson />}
            />

            <Route
              path="lessons/edit/:id"
              element={<EditLesson />}
            />

            {/* =================================================
                QUIZZES
            ================================================= */}

            <Route
              path="quizzes"
              element={<ManageQuizzes />}
            />

            <Route
              path="quizzes/create"
              element={<CreateQuiz />}
            />

            <Route
              path="quizzes/edit/:id"
              element={<EditQuiz />}
            />

            {/* =================================================
                STUDENTS
            ================================================= */}

            <Route
              path="students"
              element={<StudentRecords />}
            />

            <Route
              path="students/progress"
              element={<StudentProgress />}
            />

            <Route
              path="students/report/:id"
              element={<StudentReport />}
            />

            {/* =================================================
                PROFILE
            ================================================= */}

            <Route
              path="profile"
              element={<TeacherProfile />}
            />

            {/* =================================================
                SETTINGS
            ================================================= */}

            <Route
              path="settings"
              element={<TeacherSettings />}
            />

          </Route>

        </Route>

      </Route>

      {/* =====================================================
          UNAUTHORIZED
      ===================================================== */}

      <Route
        path="/unauthorized"
        element={
          <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-100">

            <div className="text-center">

              <h1 className="text-5xl font-bold text-purple-700">
                403
              </h1>

              <p className="mt-3 text-lg text-gray-600">
                You are not authorized to access this page.
              </p>

              <a
                href="/"
                className="mt-6 inline-block rounded-lg bg-purple-700 px-5 py-3 font-semibold text-white transition hover:bg-purple-800"
              >
                Go Home
              </a>

            </div>

          </div>
        }
      />

      {/* =====================================================
          PAGE NOT FOUND
      ===================================================== */}

      <Route
        path="*"
        element={
          <div className="flex min-h-[60vh] items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-100">

            <div className="text-center">

              <h1 className="text-5xl font-bold text-purple-700">
                404
              </h1>

              <p className="mt-3 text-gray-600">
                Page Not Found
              </p>

            </div>

          </div>
        }
      />

    </Routes>
  );
};

export default AppRoutes;