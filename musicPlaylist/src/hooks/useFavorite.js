import { useState, useEffect } from 'react';

export const useFavorites = () => {
    // Load favorites from localStorage on first render
    const [favoriteIds, setFavoriteIds] = useState(() => {
        try {
            const saved = localStorage.getItem('musicAppFavorites');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error("Failed to load favorites:", error);
            return [];
        }
    });

    // Save favorites to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('musicAppFavorites', JSON.stringify(favoriteIds));
    }, [favoriteIds]);

    // Add or remove a song from favorites
    const toggleFavorite = (songId) => {
        setFavoriteIds(prev => {
            if (prev.includes(songId)) {
                return prev.filter(id => id !== songId);
            } else {
                return [...prev, songId];
            }
        });
    };

    // Check if a song is favorited
    const isFavorite = (songId) => {
        return favoriteIds.includes(songId);
    };

    return {
        favoriteIds,
        toggleFavorite,
        isFavorite
    };
};