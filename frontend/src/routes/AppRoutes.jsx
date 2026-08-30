import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/public/LandingPage";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import VerifyOTP from "../pages/auth/VerifyOTP";
import ForgotPassword from "../pages/auth/ForgotPassword";
import VerifyResetOTP from "../pages/auth/VerifyResetOTP";
import ResetPassword from "../pages/auth/ResetPassword";
import StudentLayout from "../layouts/StudentLayout";
import TeacherLayout from "../layouts/TeacherLayout";
import StudentDashboard from "../pages/Student/StudentDashboard";
import Lessons from "../pages/Student/Lessons";
import LessonDetails from "../pages/Student/LessonDetails";
import Quizzes from "../pages/Student/Quizzes";
import Quiz from "../pages/Student/Quiz";
import QuizResult from "../pages/Student/QuizResult";
import Progress from "../pages/Student/Progress";
import WeakTopics from "../pages/Student/WeakTopics";
import Recommendations from "../pages/Student/Recommendations";
import AITutor from "../pages/Student/AITutor";
import StudentProfile from "../pages/Student/Profile";
import StudentSettings from "../pages/Student/Settings";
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
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-otp" element={<VerifyOTP />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify-reset-otp" element={<VerifyResetOTP />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<RoleRoute allowedRoles={["STUDENT"]} />}>
          <Route element={<StudentLayout />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/lessons" element={<Lessons />} />
            <Route path="/student/lessons/:id" element={<LessonDetails />} />
            <Route path="/student/quizzes" element={<Quizzes />} />
            <Route path="/student/quiz/:id" element={<Quiz />} />
            <Route path="/student/quiz-result/:id" element={<QuizResult />} />
            <Route path="/student/progress" element={<Progress />} />
            <Route path="/student/weak-topics" element={<WeakTopics />} />
            <Route path="/student/recommendations" element={<Recommendations />} />
            <Route path="/student/ai-tutor" element={<AITutor />} />
            <Route path="/student/profile" element={<StudentProfile />} />
            <Route path="/student/settings" element={<StudentSettings />} />
          </Route>
        </Route>

        <Route element={<RoleRoute allowedRoles={["TEACHER"]} />}>
          <Route element={<TeacherLayout />}>
            <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
            <Route path="/teacher/lessons" element={<ManageLessons />} />
            <Route path="/teacher/lessons/create" element={<CreateLesson />} />
            <Route path="/teacher/lessons/edit/:id" element={<EditLesson />} />
            <Route path="/teacher/quizzes" element={<ManageQuizzes />} />
            <Route path="/teacher/quizzes/create" element={<CreateQuiz />} />
            <Route path="/teacher/quizzes/edit/:id" element={<EditQuiz />} />
            <Route path="/teacher/students" element={<StudentRecords />} />
            <Route path="/teacher/students/progress" element={<StudentProgress />} />
            <Route path="/teacher/students/report/:id" element={<StudentReport />} />
            <Route path="/teacher/profile" element={<TeacherProfile />} />
            <Route path="/teacher/settings" element={<TeacherSettings />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<div className="grid min-h-screen place-items-center p-10">Page Not Found</div>} />
    </Routes>
  );
}
