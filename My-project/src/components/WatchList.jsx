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
function WatchList({watchList,setWatchList}) {
  const[search,setSearch]=useState('');
  const[genreList, setGenreList] = useState([])
  console.log(search);
  function handleAscending(){
    let sortAscending=watchList.sort((movObjA,movObjB)=>{
      return movObjA.vote_average-movObjB.vote_average;
    })
    setWatchList([...sortAscending]);
  }
  function handleDecending(){
    let sortDecending=watchList.sort((movObjA,movObjB)=>{
      return movObjB.vote_average-movObjA.vote_average;
    });
        setWatchList([...sortDecending]);
  }
  useEffect(()=>{
    let temp = watchList.map((movieObj)=>{
      return genreids[movieObj.genre_ids[0]]
    })
    const uniqueGenres=new Set(temp);
    const genre=["All Genres",...uniqueGenres];
    setGenreList(genre);
    console.log(genre);
  },[watchList])
  return (

    <div>
     {/* {Filter} */}
    <div className="flex mx-8 my-6">
      {
        genreList.map((genre)=>(
          <div className="flex justify-center items-center h-[3rem] w-[10rem] bg-gray-400/50 rounded-xl text-white font-bold mx-4">{genre}</div>
        ))
      }
    </div>
    {/* search bar */}
      <div className="flex justify-center my-10 ">
        <input  placeholder="Search Movies" className="h-[3rem] w-[18rem] bg-gray-200 px-4 outline-none border border-slate-600 " 
        type="text"
        value={search}
        onChange={(e)=> setSearch(e.target.value)} />
      </div>
       {/* WatchList Table */}
      <div className="m-8">
        <div className="overflow-x-auto shadow-lg rounded-2xl">
          <table className="w-full border-collapse">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide">
                  Poster
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide">
                  <i onClick={handleAscending} class="fa-solid fa-arrow-up m-2"></i>
                  Ratings
                  <i onClick={handleDecending} class="fa-solid fa-arrow-down m-2"></i>
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide">
                  Popularity
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide">
                  Genre
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold uppercase tracking-wide">
                  Delete
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {watchList.filter((movie)=>(movie.title.toLowerCase().includes(search.toLowerCase()))).map((movie)=>(
                <tr className="hover:bg-gray-100 transition-colors">
                <td className="px-6 py-4">
                  <img
                    className="h-24 w-40 rounded-lg shadow-md object-cover"
                    src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
                    alt="Poster"
                  />
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">
                  {movie.title}
                </td>
                <td className="px-6 py-4 text-gray-700">{movie.vote_average}</td>
                <td className="px-6 py-4 text-gray-700">{movie.vote_count}</td>
                <td className="px-6 py-4 text-gray-700">{genreids[movie.genre_ids[0]]}</td>
                <td className="px-6 py-4 text-center">
                  <button className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition">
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
