import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const questions = [
  {
    id: 1,
    question: "Which of the following is not a React hook?",
    options: ["useState", "useComponent", "useEffect", "useReducer"],
    answer: 1
  },
  {
    id: 2,
    question: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
    answer: 2
  },
  {
    id: 3,
    question: "In JavaScript, what is a block of code called that is used to perform a specific task?",
    options: ["Variable", "Function", "Declaration", "String"],
    answer: 1
  }
];

export default function MockTests() {
  const [currentAnswers, setCurrentAnswers] = useState({});
  const navigate = useNavigate();

  const handleOptionChange = (qId, optionIdx) => {
    setCurrentAnswers({ ...currentAnswers, [qId]: optionIdx });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let score = 0;
    questions.forEach(q => {
      if (currentAnswers[q.id] === q.answer) {
        score += 1;
      }
    });
    
    const percentage = Math.round((score / questions.length) * 100);
    // Passing score via local storage for simplicity
    localStorage.setItem('lastScore', percentage);
    navigate('/score-card');
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1>Mock Test: Web Development</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Answer all questions to the best of your ability. Good luck!</p>
      
      <form onSubmit={handleSubmit}>
        {questions.map((q, index) => (
          <div key={q.id} className="card question-card">
            <h3>{index + 1}. {q.question}</h3>
            <div style={{ marginTop: '1rem' }}>
              {q.options.map((opt, optIdx) => (
                <label key={optIdx} className="option-label">
                  <input 
                    type="radio" 
                    name={`question-${q.id}`}
                    checked={currentAnswers[q.id] === optIdx}
                    onChange={() => handleOptionChange(q.id, optIdx)}
                    required
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
        
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
          <button type="submit" className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
            Submit Test
          </button>
        </div>
      </form>
    </div>
  );
}
