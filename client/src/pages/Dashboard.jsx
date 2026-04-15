import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { S } from '../styles';

export default function Dashboard() {
  const [data, setData] = useState(null);

  const load = () => {
    fetch('/api/dashboard')
      .then((r) => r.json())
      .then(setData);
  };

  useEffect(() => {
    load();
  }, []);

  if (!data) return <div style={S.page}>Loading...</div>;

  return (
    <div style={S.page}>
      <h1 style={{ fontSize: 28, margin: '8px 0 4px' }}>Welcome back, {data.studentName} 👋</h1>
      <p style={{ color: '#6b7280', marginTop: 0 }}>Here's what's happening with your learning.</p>

      <h2 style={S.section}>📚 My Courses</h2>
      {data.enrolledCourses.length === 0 ? (
        <div style={S.card}>
          <p style={{ margin: 0, color: '#6b7280' }}>
            You haven't enrolled in any courses yet.{' '}
            <Link to="/" style={{ color: '#2563eb', fontWeight: 600 }}>
              Browse courses →
            </Link>
          </p>
        </div>
      ) : (
        <div style={S.grid}>
          {data.enrolledCourses.map((c) => (
            <Link key={c.id} to={`/courses/${c.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ ...S.card, marginBottom: 0, cursor: 'pointer' }}>
                <div style={{ fontSize: 32, marginBottom: 6 }}>{c.emoji}</div>
                <h3 style={S.cardTitle}>{c.title}</h3>
                <p style={{ ...S.cardSub, marginBottom: 0 }}>👤 {c.instructor}</p>
                <div style={{ marginTop: 14, fontSize: 13, color: '#6b7280' }}>
                  Progress: <strong style={{ color: '#1a1f36' }}>{c.progress}%</strong>
                </div>
                <div style={S.barOuter}>
                  <div style={S.barInner(c.progress)} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <h2 style={S.section}>📅 Upcoming Classes</h2>
      {data.upcomingClasses.length === 0 ? (
        <div style={S.card}>
          <p style={{ margin: 0, color: '#6b7280' }}>No upcoming classes.</p>
        </div>
      ) : (
        data.upcomingClasses.map((cl) => (
          <div key={cl.id} style={{ ...S.card, display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ fontSize: 32 }}>{cl.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{cl.title}</div>
              <div style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>
                {cl.courseTitle} • {cl.date}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
