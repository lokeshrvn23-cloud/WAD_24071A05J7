import { useEffect, useState } from 'react';
import { Award, RefreshCcw, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ScoreCard() {
  const [score, setScore] = useState(0);

  useEffect(() => {
    const savedScore = localStorage.getItem('lastScore');
    if (savedScore) {
      setScore(parseInt(savedScore));
    }
  }, []);

  const getRemark = () => {
    if (score >= 80) return "Excellent!";
    if (score >= 60) return "Good Job!";
    if (score >= 40) return "Needs Improvement";
    return "Please Try Again";
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
      <h1>Your Score Card</h1>
      
      <div className="card glass-panel" style={{ marginTop: '2rem', padding: '3rem 2rem' }}>
        <Award size={48} color="var(--primary)" />
        
        <div className="score-circle" style={{ '--score': score }}>
          <span className="score-text">{score}%</span>
        </div>
        
        <h2>{getRemark()}</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          You have completed the Web Development Mock Test.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/mock-tests" className="btn btn-secondary">
            <RefreshCcw size={18} /> Retake Test
          </Link>
          <Link to="/subjects" className="btn btn-primary">
            <Home size={18} /> Back to Subjects
          </Link>
        </div>
      </div>
    </div>
  );
}
