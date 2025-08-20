import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FavoriteContext } from "../Context/FavoriteContex";
import Navbar from "../Navbar/Navbar";

const FavoritePage = () => {

  const { favorite } = useContext(FavoriteContext);

  if (favorite.length === 0) {
    return <h2 className="text-center mt-10 text-xl">No favorites yet ❤️</h2>;
  }

  return (
   <div>
             <Navbar   />
     <div className="p-10 px-5 sm:px-15 md:px-30 lg:px-40 min-h-screen">
        

        

      <h1 style={{ color: '#002f34' }} className="text-2xl mb-4">Your Favorites</h1>


      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pt-5">
        {favorite.map((item) => (
          <div key={item.id}
            style={{ borderWidth: '1px', borderColor: 'lightgray' }}
            className="w-full h-72 rounded-md border-solid bg-gray-50 cursor-pointer"
          >
            <Link to={'/details'} state={{ item }}>
              <div className="w-full flex justify-center p-2 overflow-hidden">
                <img
                  className="h-36 object-contain"
                  src={item.imageUrl || 'https://via.placeholder.com/150'}
                  alt={item.title}
                />
              </div>
              <div className="details p-1 pl-4 pr-4">
                <h1 className="font-bold text-xl">₹ {item.price}</h1>
                <p><b>Items:</b> {item.category}</p>
                <p><b>Title:</b> {item.title}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
   </div>
  );
};

export default FavoritePage;
