import React from "react";
import SONG_DATA from "../data/songs.json";
import SongCard from "./SongCard";

const SongList = ({ onViewDetails, favoritesCount }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <header className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-gray-900">Music Library</h1>
        <p className="text-gray-500">Enjoy the best music tracks</p>
      </header>
      <div className="bg-linear-to-r from-indigo-50 to-blue-50 p-5 rounded-xl border border-indigo-100 flex justify-between items-center shadow-sm">
        <span className="text-indigo-800 font-bold">
          Your Favorite Songs
        </span>
        <span className="bg-indigo-600 text-white text-sm font-bold px-3 py-1 rounded-full">
          {favoritesCount}
        </span>
      </div>

      <div className="space-y-3">
        {SONG_DATA.map((song) => (
          <SongCard key={song.id} song={song} onViewDetails={onViewDetails} />
        ))}
      </div>
    </div>
  );
};

export default SongList;
