import React, { useEffect, useState } from "react";
import axios from "axios";
import Banner from "./Banner";
import MovieCard from "./MovieCard";
import Pagination from "./pagination";
// https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1
function Movies({handleAddtoWatchList,watchList}) {
  const [movies, setMovies] = useState([]);
  const[maxPage,setMaxPage]=useState(null);
    const[page,setPage]=useState(1);
    function PageNext(){
      if(page<maxPage)
      setPage(page+1);
    }
    function PagePrevious(){
      if(page>1)
      setPage(page-1);
    }
  useEffect(() => {
    async function fetchMovies() {
      var response = await axios.get(
        `https://api.themoviedb.org/3/movie/now_playing?api_key=b16473dbf68ce30a3b1397d68ab81da4&language=en-US&page=${page}`
      );
      console.log(response.data.results);
      setMovies(response.data.results);
      setMaxPage(response.data.total_pages)
    }
    fetchMovies();
  }, [page]);
  return (
    <div>
      <Banner />
      <div className="text-2xl font-bold text-center">
        <h1>Trending Movies</h1>
      </div>
      <div className="flex gap-8 flex-wrap m-20">
        {movies &&
          movies.map((movie) => <MovieCard movieobj={movie} handleAddtoWatchList={handleAddtoWatchList} watchList={watchList}/>)}
      </div>
      <Pagination nextFn={PageNext} prevFn={PagePrevious} pageNo={page}/>
    </div>
  );
}

export default Movies;
