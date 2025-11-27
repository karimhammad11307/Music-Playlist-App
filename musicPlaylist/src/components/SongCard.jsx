import React from 'react';

const SongCard = ({ song, onViewDetails }) => {
    return (
        <div className="bg-white p-6 shadow-md rounded-xl flex justify-between items-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100">
            <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800">{song.title}</h3>
                <p className="text-sm text-gray-500">{song.artist}</p>
            </div>
            <button
                onClick={() => onViewDetails(song)}
                className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium shadow-sm hover:bg-indigo-700 transition-colors"
            >
                View
            </button>
        </div>
    );
};

export default SongCard;