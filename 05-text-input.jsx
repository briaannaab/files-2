import { useState } from 'react';

export default function App(){
    const [text, setText] = useState('')
    
    return (
        <div className="p-8 min-h-screen bg-gradient-to-br from-green-50 to-teal-100">
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
                <h1 className="text-4xl font-bold text-teal-600 mb-6">
                    Text Transformer ✨
                </h1>
                
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full border-2 border-teal-300 p-3 rounded-lg focus:outline-none focus:border-teal-500 mb-6"
                    placeholder="type something..."
                />
                
                <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-blue-900 mb-2">Normal:</h3>
                        <p className="text-gray-800">{text || '(empty)'}</p>
                    </div>
                    
                    <div className="bg-purple-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-purple-900 mb-2">Uppercase:</h3>
                        <p className="text-gray-800">{text.toUpperCase() || '(empty)'}</p>
                    </div>
                    
                    <div className="bg-pink-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-pink-900 mb-2">Character Count:</h3>
                        <p className="text-2xl font-bold text-pink-600">{text.length}</p>
                    </div>
                </div>
                
                <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                    <h3 className="font-bold text-yellow-900 mb-2">💡 Notice:</h3>
                    <p className="text-sm text-yellow-800">
                        As you type, all three sections update automatically! That's React's reactivity in action.
                    </p>
                </div>
            </div>
        </div>
    )
}
