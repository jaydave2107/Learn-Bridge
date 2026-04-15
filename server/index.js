const express = require('express');
const path = require('path');
const { courses, quizzes, upcomingClasses, enrolled, progress } = require('./data');

const app = express();
app.use(express.json());

// Tiny request logger so you can show it to the prof
app.use((req, _res, next) => {
  if (req.path.startsWith('/api')) {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  }
  next();
});

// ---------- Course endpoints ----------

app.get('/api/courses', (_req, res) => {
  // return list without full description/syllabus (lighter payload)
  const list = courses.map(({ description, syllabus, ...rest }) => rest);
  res.json(list);
});

app.get('/api/courses/:id', (req, res) => {
  const course = courses.find((c) => c.id === req.params.id);
  if (!course) return res.status(404).json({ error: 'course not found' });
  res.json({ ...course, enrolled: enrolled.has(course.id) });
});

// ---------- Quiz endpoints ----------

app.get('/api/courses/:id/quiz', (req, res) => {
  const qs = quizzes[req.params.id];
  if (!qs) return res.status(404).json({ error: 'quiz not found' });
  // strip answers
  const safe = qs.map(({ answer, ...rest }) => rest);
  res.json(safe);
});

app.post('/api/courses/:id/quiz/submit', (req, res) => {
  const qs = quizzes[req.params.id];
  if (!qs) return res.status(404).json({ error: 'quiz not found' });
  const { answers } = req.body || {};
  if (!answers || typeof answers !== 'object') {
    return res.status(400).json({ error: 'answers object required' });
  }
  let score = 0;
  const results = qs.map((q) => {
    const picked = answers[q.id];
    const correct = picked === q.answer;
    if (correct) score++;
    return { id: q.id, correct, correctAnswer: q.answer };
  });
  res.json({ score, total: qs.length, results });
});

// ---------- Dashboard & enrollment ----------

app.get('/api/dashboard', (_req, res) => {
  const enrolledCourses = courses
    .filter((c) => enrolled.has(c.id))
    .map((c) => ({
      id: c.id,
      title: c.title,
      instructor: c.instructor,
      emoji: c.emoji,
      progress: progress[c.id] || 0,
    }));
  const classes = upcomingClasses
    .filter((cl) => enrolled.has(cl.courseId))
    .map((cl) => {
      const course = courses.find((c) => c.id === cl.courseId);
      return { ...cl, courseTitle: course?.title, emoji: course?.emoji };
    });
  res.json({
    studentName: 'Chaitanya',
    enrolledCourses,
    upcomingClasses: classes,
  });
});

app.post('/api/enroll', (req, res) => {
  const { courseId } = req.body || {};
  if (!courses.find((c) => c.id === courseId)) {
    return res.status(404).json({ error: 'course not found' });
  }
  enrolled.add(courseId);
  if (!(courseId in progress)) progress[courseId] = 0;
  res.json({ ok: true, enrolled: Array.from(enrolled) });
});

app.post('/api/unenroll', (req, res) => {
  const { courseId } = req.body || {};
  enrolled.delete(courseId);
  res.json({ ok: true, enrolled: Array.from(enrolled) });
});

// ---------- Static React build ----------

const clientDist = path.join(__dirname, 'public');
app.use(express.static(clientDist));
app.get('*', (_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`EduCloud server listening on port ${PORT}`);
});
