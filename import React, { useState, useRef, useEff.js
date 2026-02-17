import React, { useState, useRef, useEffect } from 'react';
import { Calculator, Flask, Atom, Zap, Lightbulb, BookOpen, Loader2 } from 'lucide-react';

export default function STEMSolver() {
  const [subject, setSubject] = useState('math');
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [problem]);

  const subjects = [
    { id: 'math', name: 'Mathematics', icon: Calculator, color: '#2563eb', gradient: 'from-blue-500 to-cyan-500' },
    { id: 'chemistry', name: 'Chemistry', icon: Flask, color: '#059669', gradient: 'from-emerald-500 to-teal-500' },
    { id: 'physics', name: 'Physics', icon: Atom, color: '#7c3aed', gradient: 'from-violet-500 to-purple-500' }
  ];

  const currentSubject = subjects.find(s => s.id === subject);

  const solveProblem = async () => {
    if (!problem.trim()) return;
    
    setLoading(true);
    setSolution(null);

    try {
      const systemPrompts = {
        math: `You are an expert mathematics tutor. Solve problems step-by-step with clear explanations. Include:
- Problem understanding
- Step-by-step solution with reasoning
- Final answer clearly highlighted
- Any relevant formulas or theorems used
Format your response with clear sections and use ** for emphasis.`,
        chemistry: `You are an expert chemistry tutor. Solve problems with detailed explanations including:
- Chemical concepts involved
- Balanced equations where relevant
- Step-by-step calculations
- Safety considerations if applicable
- Final answer with proper units
Format your response clearly with sections.`,
        physics: `You are an expert physics tutor. Solve problems thoroughly including:
- Physical principles and laws involved
- Given information and what we need to find
- Step-by-step solution with equations
- Diagrams or descriptions where helpful
- Final answer with correct units
Format your response with clear sections.`
      };

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `${systemPrompts[subject]}\n\nProblem: ${problem}`
            }
          ]
        })
      });

      const data = await response.json();
      const solutionText = data.content
        .filter(item => item.type === 'text')
        .map(item => item.text)
        .join('\n');

      setSolution(solutionText);
      setHistory(prev => [{
        subject,
        problem,
        solution: solutionText,
        timestamp: new Date()
      }, ...prev.slice(0, 9)]);
    } catch (error) {
      setSolution('Error: Unable to solve the problem. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatSolution = (text) => {
    if (!text) return null;
    
    const lines = text.split('\n');
    return lines.map((line, i) => {
      // Bold text
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const formatted = parts.map((part, j) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={j} className="text-gray-900 font-semibold">{part.slice(2, -2)}</strong>;
        }
        return part;
      });
      
      return <p key={i} className={line.trim() ? 'mb-3' : 'mb-1'}>{formatted}</p>;
    });
  };

  const loadFromHistory = (item) => {
    setSubject(item.subject);
    setProblem(item.problem);
    setSolution(item.solution);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Karla:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        
        * {
          font-family: 'Karla', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        code, pre {
          font-family: 'JetBrains Mono', monospace;
        }
        
        .solution-card {
          animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .subject-tab {
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .subject-tab:hover {
          transform: translateY(-2px);
        }
        
        .history-item {
          transition: all 0.2s ease;
        }
        
        .history-item:hover {
          transform: translateX(4px);
        }
        
        textarea:focus {
          outline: none;
        }
        
        .solve-btn {
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .solve-btn:hover:not(:disabled) {
          transform: scale(1.02);
        }
        
        .solve-btn:active:not(:disabled) {
          transform: scale(0.98);
        }
      `}</style>

      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">STEM Solver</h1>
          </div>
          <p className="text-gray-600 text-sm ml-13">AI-powered solutions for Math, Chemistry & Physics</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Solver */}
          <div className="lg:col-span-2 space-y-6">
            {/* Subject Selector */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Select Subject
              </label>
              <div className="grid grid-cols-3 gap-3">
                {subjects.map(subj => {
                  const Icon = subj.icon;
                  const isActive = subject === subj.id;
                  return (
                    <button
                      key={subj.id}
                      onClick={() => setSubject(subj.id)}
                      className={`subject-tab p-4 rounded-xl border-2 flex flex-col items-center gap-2 ${
                        isActive
                          ? 'border-gray-900 bg-gray-50 shadow-md'
                          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${subj.gradient} flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className={`text-sm font-semibold ${isActive ? 'text-gray-900' : 'text-gray-600'}`}>
                        {subj.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Problem Input */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Enter Your Problem
              </label>
              <textarea
                ref={textareaRef}
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder={`e.g., ${
                  subject === 'math' ? 'Solve for x: 2x² + 5x - 3 = 0' :
                  subject === 'chemistry' ? 'Balance: C₃H₈ + O₂ → CO₂ + H₂O' :
                  'Calculate the velocity of an object dropped from 50m'
                }`}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg resize-none overflow-hidden text-gray-900 placeholder-gray-400 focus:border-gray-900 transition-colors min-h-[120px]"
                rows="1"
              />
              <button
                onClick={solveProblem}
                disabled={!problem.trim() || loading}
                className={`solve-btn w-full mt-4 px-6 py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 ${
                  !problem.trim() || loading
                    ? 'bg-gray-300 cursor-not-allowed'
                    : `bg-gradient-to-r ${currentSubject.gradient} shadow-lg`
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Solving...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Solve Problem
                  </>
                )}
              </button>
            </div>

            {/* Solution Display */}
            {solution && (
              <div className="solution-card bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${currentSubject.gradient} flex items-center justify-center`}>
                    <currentSubject.icon className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Solution</h3>
                </div>
                <div className="text-gray-700 leading-relaxed">
                  {formatSolution(solution)}
                </div>
              </div>
            )}
          </div>

          {/* History Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-gray-700" />
                <h3 className="text-lg font-bold text-gray-900">Recent Problems</h3>
              </div>
              
              {history.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-8">
                  No problems solved yet. Start by entering a problem above!
                </p>
              ) : (
                <div className="space-y-2">
                  {history.map((item, idx) => {
                    const histSubj = subjects.find(s => s.id === item.subject);
                    const HistIcon = histSubj.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => loadFromHistory(item)}
                        className="history-item w-full text-left p-3 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      >
                        <div className="flex items-start gap-2">
                          <div className={`w-6 h-6 rounded bg-gradient-to-br ${histSubj.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            <HistIcon className="w-3 h-3 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-900 font-medium line-clamp-2">
                              {item.problem}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Examples Section */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Example Problems</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => {
                setSubject('math');
                setProblem('Find the derivative of f(x) = 3x³ - 2x² + 5x - 1');
              }}
              className="text-left p-4 rounded-lg border-2 border-blue-200 bg-blue-50 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <Calculator className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold text-blue-900">Calculus</span>
              </div>
              <p className="text-sm text-gray-700">Find the derivative of a polynomial function</p>
            </button>

            <button
              onClick={() => {
                setSubject('chemistry');
                setProblem('How many grams of NaCl are needed to make 500mL of a 0.5M solution?');
              }}
              className="text-left p-4 rounded-lg border-2 border-emerald-200 bg-emerald-50 hover:border-emerald-300 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <Flask className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-semibold text-emerald-900">Molarity</span>
              </div>
              <p className="text-sm text-gray-700">Calculate mass needed for a solution</p>
            </button>

            <button
              onClick={() => {
                setSubject('physics');
                setProblem('A car accelerates from 0 to 60 mph in 5 seconds. What is its acceleration?');
              }}
              className="text-left p-4 rounded-lg border-2 border-violet-200 bg-violet-50 hover:border-violet-300 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <Atom className="w-4 h-4 text-violet-600" />
                <span className="text-sm font-semibold text-violet-900">Kinematics</span>
              </div>
              <p className="text-sm text-gray-700">Calculate acceleration from velocity change</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}