import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { S } from '../styles';

export default function Landing() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/courses')
      .then((r) => r.json())
      .then((data) => {
        setCourses(data);
        setLoading(false);
      });
  }, []);

  const popular = courses.filter((c) => c.popular);

  return (
    <div style={S.page}>
      <div style={S.hero}>
        <h1 style={S.heroTitle}>Learn. Build. Deploy.</h1>
        <p style={S.heroSub}>
          EduCloud is your hub for modern software and cloud skills. Take courses, attend live classes,
          and test yourself with quizzes — all in one place.
        </p>
        <Link to="/dashboard" style={S.btnLight}>
          Go to Dashboard →
        </Link>
      </div>

      <h2 style={S.section}>🔥 Popular Courses</h2>
      {loading ? (
        <p style={{ color: '#6b7280' }}>Loading courses...</p>
      ) : (
        <div style={S.grid}>
          {popular.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      )}

      <h2 style={S.section}>All Courses</h2>
      <div style={S.grid}>
        {courses.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </div>
  );
}

function CourseCard({ course }) {
  return (
    <Link to={`/courses/${course.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{ ...S.card, marginBottom: 0, cursor: 'pointer', height: '100%', boxSizing: 'border-box' }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>{course.emoji}</div>
        <h3 style={S.cardTitle}>
          {course.title}
          {course.popular && <span style={S.pill}>Popular</span>}
        </h3>
        <p style={S.cardSub}>{course.short}</p>
        <p style={{ ...S.cardSub, marginTop: 12, fontSize: 13 }}>👤 {course.instructor}</p>
      </div>
    </Link>
  );
}
