// import React from "react";

// function MovieCard() {
//   return (
//     <>

//       <div className="flex justify-evenly">
//         <div
//           className="h-[42vh] w-[170px] bg-cover bg-center rounded-2xl"
//           style={{
//             backgroundImage: `url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtH14JzdAlYv7DDWVNK0NYn-VAURU0i5HjqQ&s)`,
//           }}
//         ></div>
//       </div>
//     </>
//   );
// }

// export default MovieCard;


import React from "react";

function MovieCard({movieobj,handleAddtoWatchList,watchList}) {
    function doesContain(){
    for(let i=0;i<watchList.length;i++){
      if(watchList[i].id===movieobj.id) return true;
    }
    return false;
  }
  return (
    <div className="flex justify-evenly">
      <div
        className="h-[42vh] w-[180px] bg-cover bg-center rounded-2xl shadow-lg relative overflow-hidden cursor-pointer transform transition duration-300 hover:scale-105"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original/${movieobj.poster_path})`,
        }}
      >
        {/* Dark overlay on hover */}
        { doesContain()?(     
             <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-gray-900/60 text-white text-lg">
        &#10060;
        </div>)
        :(
        <div onClick={()=>handleAddtoWatchList(movieobj)} className="flex items-center justify-center h-8 w-8 rounded-lg bg-gray-900/60 text-white text-lg">
        &#128525;
        </div>)
        }
        
        <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 hover:opacity-100 transition duration-300 pointer-events-none flex flex-col justify-end p-3">
          <h3 className="text-white font-bold text-sm">{movieobj.title}</h3>
          <p className="text-yellow-400 text-xs mt-1">⭐ {movieobj.vote_average}/10</p>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
