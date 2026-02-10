import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Movies from "./components/Movies";
import WatchList from "./components/WatchList";
function App() {
  const [count, setCount] = useState(0);
  const[watchList, setWatchList]=useState([]);
  function handleAddtoWatchList(movieobj){
      let updateWatchList=[...watchList,movieobj]
      setWatchList(updateWatchList)
      console.log(updateWatchList)
      localStorage.setItem('wlmovies',JSON.stringify(updateWatchList));
  }
useEffect(()=>{
  const movies=localStorage.getItem("wlmovies");
  setWatchList( JSON.parse(movies) || [] );
},[]);
  return (
    <BrowserRouter basename="/IMDB-Project">
      <div className="bg-black">
        <NavBar />
      </div>
      <Routes>
        <Route path="/" element={<Movies handleAddtoWatchList={handleAddtoWatchList} watchList={watchList}/>} />
        <Route path="/watchlist" element={<WatchList watchList={watchList} setWatchList={setWatchList} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
