import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-purple-600 mb-6">
          React State Demo 🎯
        </h1>
        
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <p className="text-6xl font-bold text-center text-purple-600 mb-4">
            {count}
          </p>
          <p className="text-center text-gray-600">Current count</p>
        </div>
        
        <div className="flex gap-3 justify-center">
          <button 
            onClick={() => setCount(count - 1)}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Decrease -
          </button>
          
          <button 
            onClick={() => setCount(0)}
            className="bg-gray-500 hover:bg-gray-600 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Reset
          </button>
          
          <button 
            onClick={() => setCount(count + 1)}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Increase +
          </button>
        </div>
        
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h2 className="font-bold text-blue-900 mb-2">💡 What's happening?</h2>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• <code className="bg-blue-100 px-1 rounded">useState(0)</code> creates state starting at 0</li>
            <li>• When you click a button, <code className="bg-blue-100 px-1 rounded">setCount</code> updates the state</li>
            <li>• React automatically re-renders the component with the new value</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
