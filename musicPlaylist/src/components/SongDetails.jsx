import React, { useState } from 'react';

const SongDetails = ({ song, isFavorite, onToggleFavorite, onBack }) => {
    const [message, setMessage] = useState('');

    const handleToggle = () => {
        onToggleFavorite(song.id);
        setMessage(isFavorite ? 'Removed from favorites.' : 'Added to favorites!');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-md mx-auto animate-slideUp">
            <div className="bg-indigo-600 p-8 text-center">
                <div className="w-24 h-24 bg-white/20 rounded-full mx-auto flex items-center justify-center text-4xl mb-4 backdrop-blur-sm">
                    🎵
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">{song.title}</h2>
                <p className="text-indigo-200">{song.artist}</p>
            </div>

            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center text-gray-600 bg-gray-50 p-4 rounded-lg">
                    <span>Duration</span>
                    <span className="font-mono font-bold">{song.duration}</span>
                </div>

                {message && (
                    <div className={`p-3 rounded-lg text-center text-sm font-semibold transition-all duration-300 ${
                        message.includes('Removed') 
                        ? 'bg-red-50 text-red-600 border border-red-100' 
                        : 'bg-green-50 text-green-600 border border-green-100'
                    }`}>
                        {message}
                    </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={onBack}
                        className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
                    >
                        ← Back
                    </button>
                    
                    <button
                        onClick={handleToggle}
                        className={`flex items-center justify-center px-4 py-3 rounded-xl text-white font-semibold shadow-md transition-all active:scale-95 ${
                            isFavorite 
                            ? 'bg-red-500 hover:bg-red-600' 
                            : 'bg-green-500 hover:bg-green-600'
                        }`}
                    >
                        {isFavorite ? 'Remove ❤️' : 'Add 🤍'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SongDetails;