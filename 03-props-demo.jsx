import { useState } from 'react';

// A reusable Card component that receives "props"
function Card({ title, description, color, emoji }) {
  return (
    <div className={`${color} rounded-lg p-6 shadow-md`}>
      <div className="text-4xl mb-3">{emoji}</div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

// A button component with props
function TaskButton({ label, onClick, completed }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-lg transition ${
        completed 
          ? 'bg-green-100 border-2 border-green-400' 
          : 'bg-white border-2 border-gray-200 hover:border-indigo-300'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
          completed ? 'bg-green-500 border-green-500' : 'border-gray-300'
        }`}>
          {completed && <span className="text-white text-sm">✓</span>}
        </div>
        <span className={completed ? 'line-through text-gray-500' : 'text-gray-800'}>
          {label}
        </span>
      </div>
    </button>
  );
}

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, label: 'Learn about components', completed: true },
    { id: 2, label: 'Understand props', completed: false },
    { id: 3, label: 'Master state', completed: false },
  ]);
  
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-indigo-600 mb-8 text-center">
          React Props & Components 🧩
        </h1>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card 
            emoji="📦"
            title="Components"
            description="Reusable pieces of UI that you can use anywhere"
            color="bg-blue-50"
          />
          <Card 
            emoji="🎁"
            title="Props"
            description="Data passed from parent to child components"
            color="bg-purple-50"
          />
          <Card 
            emoji="🔄"
            title="State"
            description="Data that changes and causes re-renders"
            color="bg-pink-50"
          />
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Learning Tasks (Click to toggle)
          </h2>
          <div className="space-y-3">
            {tasks.map(task => (
              <TaskButton
                key={task.id}
                label={task.label}
                completed={task.completed}
                onClick={() => toggleTask(task.id)}
              />
            ))}
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
          <h3 className="font-bold text-yellow-900 mb-2">💡 Props Explained:</h3>
          <p className="text-sm text-yellow-800">
            Notice how the Card and TaskButton components are reused multiple times with different data? 
            That's props! We pass different values (title, emoji, label, etc.) to the same component template.
          </p>
        </div>
      </div>
    </div>
  );
}
