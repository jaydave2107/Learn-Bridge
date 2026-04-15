import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { S } from '../styles';

export default function CourseDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [course, setCourse] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => {
    fetch(`/api/courses/${id}`)
      .then((r) => (r.ok ? r.json() : null))
      .then(setCourse);
  };

  useEffect(() => {
    load();
  }, [id]);

  const toggleEnroll = async () => {
    setBusy(true);
    const endpoint = course.enrolled ? '/api/unenroll' : '/api/enroll';
    await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseId: id }),
    });
    setBusy(false);
    load();
  };

  if (!course) return <div style={S.page}>Loading...</div>;

  return (
    <div style={S.page}>
      <Link to="/" style={{ color: '#6b7280', textDecoration: 'none', fontSize: 14 }}>
        ← Back to courses
      </Link>

      <div style={{ ...S.card, marginTop: 16 }}>
        <div style={{ fontSize: 56, marginBottom: 8 }}>{course.emoji}</div>
        <h1 style={{ margin: 0, fontSize: 28 }}>
          {course.title}
          {course.enrolled && <span style={S.pill}>Enrolled</span>}
        </h1>
        <p style={{ ...S.cardSub, fontSize: 15 }}>👤 Instructor: {course.instructor}</p>
        <p style={{ color: '#4b5563', lineHeight: 1.6, marginTop: 12 }}>{course.description}</p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
          <button
            style={course.enrolled ? S.btnOutline : S.btn}
            onClick={toggleEnroll}
            disabled={busy}
          >
            {course.enrolled ? 'Unenroll' : 'Enroll Now'}
          </button>
          <button style={S.btnOutline} onClick={() => nav(`/courses/${id}/quiz`)}>
            Take Quiz →
          </button>
        </div>
      </div>

      <h2 style={S.section}>📖 Syllabus</h2>
      <div style={S.card}>
        {course.syllabus.map((mod, i) => (
          <div
            key={i}
            style={{
              padding: '12px 0',
              borderBottom: i < course.syllabus.length - 1 ? '1px solid #f3f4f6' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              style={{
                background: '#eff6ff',
                color: '#2563eb',
                width: 28,
                height: 28,
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                fontSize: 13,
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <div style={{ color: '#1a1f36' }}>{mod}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
