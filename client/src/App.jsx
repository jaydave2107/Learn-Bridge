import { Routes, Route, Link, NavLink } from 'react-router-dom';
import { S } from './styles';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import CourseDetail from './pages/CourseDetail';
import Quiz from './pages/Quiz';

export default function App() {
  return (
    <div>
      <nav style={S.nav}>
        <Link to="/" style={S.navBrand}>
          🎓 EduCloud
        </Link>
        <div style={S.navLinks}>
          <NavLink to="/" end style={({ isActive }) => (isActive ? S.navLinkActive : S.navLink)}>
            Home
          </NavLink>
          <NavLink to="/dashboard" style={({ isActive }) => (isActive ? S.navLinkActive : S.navLink)}>
            Dashboard
          </NavLink>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/courses/:id/quiz" element={<Quiz />} />
      </Routes>
    </div>
  );
}
