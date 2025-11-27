import React, { useState } from 'react';
import SongList from './components/SongList';
import SongDetails from './components/SongDetails';
import { useFavorites } from './hooks/useFavorite';

const App = () => {
    const [currentPage, setCurrentPage] = useState('list');
    const [selectedSong, setSelectedSong] = useState(null);
    const { favoriteIds, toggleFavorite, isFavorite } = useFavorites();

    const handleViewDetails = (song) => {
        setSelectedSong(song);
        setCurrentPage('details');
    };

    const handleBackToList = () => {
        setCurrentPage('list');
        setSelectedSong(null);
    };

    return (
        <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 font-sans">
            <div className="max-w-2xl mx-auto">
                {currentPage === 'list' ? (
                    <SongList 
                        onViewDetails={handleViewDetails}
                        favoritesCount={favoriteIds.length}
                    />
                ) : (
                    <SongDetails 
                        song={selectedSong}
                        isFavorite={isFavorite(selectedSong.id)}
                        onToggleFavorite={toggleFavorite}
                        onBack={handleBackToList}
                    />
                )}
            </div>
        </div>
    );
};

export default App;