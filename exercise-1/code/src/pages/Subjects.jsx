import { Book, Code, Database, Globe, Monitor, Cpu } from 'lucide-react';

const subjects = [
  { id: 1, name: 'Web Technologies', icon: <Globe size={24} />, desc: 'HTML, CSS, JS, React' },
  { id: 2, name: 'Data Structures', icon: <Database size={24} />, desc: 'Trees, Graphs, Arrays' },
  { id: 3, name: 'Programming in C', icon: <Code size={24} />, desc: 'Pointers, Structs, Functions' },
  { id: 4, name: 'Operating Systems', icon: <Monitor size={24} />, desc: 'Processes, Memory Management' },
  { id: 5, name: 'Computer Networks', icon: <Cpu size={24} />, desc: 'OSI Model, TCP/IP, Routing' },
  { id: 6, name: 'Mathematics', icon: <Book size={24} />, desc: 'Linear Algebra, Calculus' },
];

export default function Subjects() {
  return (
    <div className="animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1>Available Subjects</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Explore our wide range of subjects designed to prepare you for your upcoming examinations.
        </p>
      </div>
      
      <div className="grid">
        {subjects.map((sub) => (
          <div key={sub.id} className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ padding: '1rem', background: 'var(--background)', borderRadius: '50%', color: 'var(--primary)', marginBottom: '1rem' }}>
              {sub.icon}
            </div>
            <h3>{sub.name}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{sub.desc}</p>
            <button className="btn btn-secondary" style={{ marginTop: 'auto', width: '100%' }}>View Syllabus</button>
          </div>
        ))}
      </div>
    </div>
  );
}
