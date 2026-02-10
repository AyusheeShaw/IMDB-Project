// import React from "react";

// function WatchList() {
//   return (
//     <div className="m-8">
//       <table className="w-full">
//         <thead className=" border border-gray-900 bg-gray-300">
//           <th>Poster</th>
//           <th>Name</th>
//           <th>Ratings</th>
//           <th>Popularity</th>
//           <th>Genre</th>
//           <th>Delete Movies</th>
//         </thead>
//         <tbody>
//           <tr>
//             <td>
//               <img
//                 className="h-[6rem] w-[10rem] m-6"
//                 src={`https://image.tmdb.org/t/p/original//1E5baAaEse26fej7uHcjOgEE2t2.jpg`}
//                 alt=""
//               />
//             </td>
//             <td>Fast and Furious</td>
//             <td>7.8</td>
//             <td>141</td>
//             <td>Action</td>
//             <td style={{ color: "red" }}>Delete Movies</td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default WatchList;
import React, { useEffect, useState } from "react";
import { genreids } from "./genreids";

function WatchList({ watchList, setWatchList }) {
  const [search, setSearch] = useState("");
  const [genreList, setGenreList] = useState([]);
  const [currGenre, setCurrGenre] = useState("All Genres");

  function handleAscending() {
    let sortAscending = [...watchList].sort(
      (a, b) => a.vote_average - b.vote_average
    );
    setWatchList(sortAscending);
  }

  function handleDecending() {
    let sortDecending = [...watchList].sort(
      (a, b) => b.vote_average - a.vote_average
    );
    setWatchList(sortDecending);
  }

  useEffect(() => {
    let temp = watchList.map(
      (movieObj) => genreids[movieObj.genre_ids[0]]
    );
    const uniqueGenres = new Set(temp);
    const genre = ["All Genres", ...uniqueGenres];
    setGenreList(genre);
  }, [watchList]);

  function handleFilter(genre) {
    setCurrGenre(genre);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 py-10">
      {/* Filters */}
      <div className="flex flex-wrap justify-center mx-8 my-6">
        {genreList.map((genre) => (
          <div
            key={genre}
            onClick={() => handleFilter(genre)}
            className={`mx-3 my-2 flex justify-center items-center h-[3rem] w-[11rem] rounded-full font-semibold cursor-pointer transition-all duration-300 shadow-md
              ${
                currGenre === genre
                  ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white scale-105"
                  : "bg-white/70 backdrop-blur-md text-gray-800 hover:bg-blue-100 hover:scale-105"
              }`}
          >
            {genre}
          </div>
        ))}
      </div>

      {/* Search Bar */}
      <div className="flex justify-center my-10">
        <input
          placeholder="Search Movies"
          className="h-[3rem] w-[22rem] rounded-full bg-white px-5 outline-none border border-gray-300 shadow-md
          focus:ring-4 focus:ring-blue-300 focus:border-blue-500 transition-all"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* WatchList Table */}
      <div className="m-8">
        <div className="overflow-x-auto rounded-3xl shadow-2xl bg-white/80 backdrop-blur-lg border border-gray-200">
          <table className="w-full border-collapse">
            <thead className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide">
                  Poster
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide">
                  <i
                    onClick={handleAscending}
                    className="fa-solid fa-arrow-up m-2 cursor-pointer hover:text-green-400 transition"
                  ></i>
                  Ratings
                  <i
                    onClick={handleDecending}
                    className="fa-solid fa-arrow-down m-2 cursor-pointer hover:text-red-400 transition"
                  ></i>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide">
                  Popularity
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide">
                  Genre
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide">
                  Delete
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 bg-white">
              {watchList
                .filter((movie) => {
                  if (currGenre === "All Genres") return true;
                  return (
                    genreids[movie.genre_ids[0]] === currGenre
                  );
                })
                .filter((movie) =>
                  movie.title
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((movie) => (
                  <tr
                    key={movie.id}
                    className="hover:bg-blue-50 hover:scale-[1.01] transition-all duration-200"
                  >
                    <td className="px-6 py-4">
                      <img
                        className="h-28 w-44 rounded-xl shadow-lg object-cover hover:scale-105 transition-transform duration-300"
                        src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
                        alt="Poster"
                      />
                    </td>

                    <td className="px-6 py-4 font-medium text-gray-900">
                      {movie.title}
                    </td>

                    <td className="px-6 py-4 text-gray-700">
                      {movie.vote_average}
                    </td>

                    <td className="px-6 py-4 text-gray-700">
                      {movie.vote_count}
                    </td>

                    <td className="px-6 py-4 text-gray-700">
                      {genreids[movie.genre_ids[0]]}
                    </td>

                    <td className="px-6 py-4 text-center">
                      <button
                        className="px-5 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full shadow-lg
                        hover:scale-105 hover:shadow-xl transition-all duration-200 active:scale-95"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default WatchList;
