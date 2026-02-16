import { useState } from 'react';

export default function App(){
    const [color, setColor] = useState('gray')
    
    return (
        <div className="p-8 min-h-screen bg-gradient-to-br from-orange-50 to-red-100">
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
                <h1 className="text-4xl font-bold text-orange-600 mb-6">
                    Color Picker 🎨
                </h1>
                
                <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-700 mb-3">
                        Choose a color:
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        <button 
                            onClick={() => setColor('red')} 
                            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition shadow"
                        >
                            Red
                        </button>
                        <button 
                            onClick={() => setColor('blue')} 
                            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition shadow"
                        >
                            Blue
                        </button>
                        <button 
                            onClick={() => setColor('green')} 
                            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition shadow"
                        >
                            Green
                        </button>
                        <button 
                            onClick={() => setColor('purple')} 
                            className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg transition shadow"
                        >
                            Purple
                        </button>
                        <button 
                            onClick={() => setColor('orange')} 
                            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition shadow"
                        >
                            Orange
                        </button>
                        <button 
                            onClick={() => setColor('gray')} 
                            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition shadow"
                        >
                            Reset
                        </button>
                    </div>
                </div>
                
                <div className="bg-gray-100 p-8 rounded-lg">
                    <h2 className="text-lg font-semibold text-gray-700 mb-4">
                        Preview:
                    </h2>
                    <div 
                        style={{ backgroundColor: color }}
                        className="w-full h-48 rounded-lg shadow-lg border-4 border-white transition-all duration-300"
                    >
                    </div>
                    
                    <p className="mt-4 text-center text-xl font-semibold text-gray-700">
                        Current color: <span className="text-orange-600">{color}</span>
                    </p>
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-bold text-blue-900 mb-2">💡 What's happening?</h3>
                    <ul className="text-sm text-blue-800 space-y-1">
                        <li>• Each button calls <code className="bg-blue-100 px-1 rounded">setColor</code> with a different color</li>
                        <li>• The box uses <code className="bg-blue-100 px-1 rounded">style={'{'}backgroundColor: color{'}'}</code> for dynamic styling</li>
                        <li>• React re-renders when state changes, updating the UI automatically</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
