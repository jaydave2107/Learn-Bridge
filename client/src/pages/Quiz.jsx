import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { S } from '../styles';

export default function Quiz() {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [courseTitle, setCourseTitle] = useState('');
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`/api/courses/${id}/quiz`).then((r) => r.json()),
      fetch(`/api/courses/${id}`).then((r) => r.json()),
    ]).then(([qs, course]) => {
      setQuestions(qs);
      setCourseTitle(course.title);
      setLoading(false);
    });
  }, [id]);

  const pick = (qid, idx) => {
    if (result) return;
    setAnswers({ ...answers, [qid]: idx });
  };

  const submit = async () => {
    const res = await fetch(`/api/courses/${id}/quiz/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers }),
    });
    setResult(await res.json());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const reset = () => {
    setAnswers({});
    setResult(null);
  };

  if (loading) return <div style={S.page}>Loading quiz...</div>;

  const allAnswered = questions.length > 0 && questions.every((q) => answers[q.id] !== undefined);

  return (
    <div style={S.page}>
      <Link to={`/courses/${id}`} style={{ color: '#6b7280', textDecoration: 'none', fontSize: 14 }}>
        ← Back to course
      </Link>

      <div style={{ ...S.card, marginTop: 16 }}>
        <h1 style={{ margin: 0, fontSize: 24 }}>📝 Quiz: {courseTitle}</h1>
        <p style={S.cardSub}>Answer all {questions.length} questions and submit to see your score.</p>
      </div>

      {result && (
        <div style={S.card}>
          <div style={S.score}>
            {result.score} / {result.total}
          </div>
          <div style={S.scoreSub}>
            {result.score === result.total
              ? '🎉 Perfect score!'
              : result.score >= result.total / 2
              ? '👍 Good job — review the ones you missed below.'
              : '📚 Keep studying — you can retake the quiz.'}
          </div>
          <div style={{ textAlign: 'center' }}>
            <button style={S.btn} onClick={reset}>
              Try Again
            </button>
          </div>
        </div>
      )}

      {questions.map((q, i) => {
        const picked = answers[q.id];
        const qResult = result?.results.find((r) => r.id === q.id);
        return (
          <div key={q.id} style={S.card}>
            <div style={{ fontWeight: 600, marginBottom: 12 }}>
              {i + 1}. {q.question}
            </div>
            {q.options.map((opt, idx) => {
              const selected = picked === idx;
              const isCorrect = result && qResult?.correctAnswer === idx;
              const isWrong = result && selected && !qResult?.correct;
              return (
                <div
                  key={idx}
                  style={S.opt(selected, isCorrect, isWrong)}
                  onClick={() => pick(q.id, idx)}
                >
                  {opt}
                </div>
              );
            })}
          </div>
        );
      })}

      {!result && (
        <button
          style={{ ...S.btn, ...(allAnswered ? {} : S.btnDisabled), width: '100%', padding: '14px' }}
          onClick={submit}
          disabled={!allAnswered}
        >
          Submit Quiz
        </button>
      )}
    </div>
  );
}
