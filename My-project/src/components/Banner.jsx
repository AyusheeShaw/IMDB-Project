// import React from "react";

// function Banner() {
//   return (

//       <div
//         className="h-[60vh] bg-cover bg-center flex items-end"
//         style={{
//           backgroundImage: `url(https://wallpaperaccess.com/full/4839516.jpg)`,
//         }}
//       >
//         <div className="w-full text-white text-3xl text-center" >Movie Title Goes Here</div>
//       </div>
  
//   );
// }

// export default Banner;



import React from "react";

function Banner() {
  return (
    <div
      className="h-[60vh] bg-cover bg-center relative flex items-center justify-center"
      style={{
        backgroundImage: `url("https://wallpaperaccess.com/full/4839516.jpg")`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          Movie Title Goes Here
        </h1>
        <p className="mt-3 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          A short description or tagline about the movie can go here.
        </p>
        <button className="mt-6 px-6 py-2 bg-yellow-500 text-black font-semibold rounded-full hover:bg-yellow-400 transition">
          Watch Now
        </button>
      </div>
    </div>
  );
}

export default Banner;
