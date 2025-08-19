import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import Favorite from '../../assets/favorite.svg';
import { FavoriteContext } from '../Context/FavoriteContex';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/firebase';
import { Button } from 'flowbite-react';

const Card = ({ items }) => {
  const[user]=useAuthState(auth)
  const { favorite, toggleFavorite } = useContext(FavoriteContext); // Fixed 'favorites' to 'favorite'

  const handleFavorite = (item) => {
    toggleFavorite(item); // Add/remove item from favorites
  };

  const isFavorite = (id) => {
    return favorite.some((fav) => fav.id === id);
  };

  return (
    <div className="p-10 px-5 sm:px-15 md:px-30 lg:px-40 min-h-screen">
      <h1 style={{ color: '#002f34' }} className="text-2xl">
        Fresh recommendations
      </h1>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pt-5">
        {items.map((item) => (
          <div
            key={item.id}
            style={{ borderWidth: '1px', borderColor: 'lightgray' }}
 suicidio className="relative w-full h-72 rounded-md border-solid bg-gray-50"
          >
            <Link
              to={`/details/${item.id}`} // Made route dynamic
              state={{ item }}
              className="block h-full"
            >
              {/* Image */}
              <div className="w-full flex justify-center p-2 overflow-hidden">
                <img
                  className="h-36 object-contain"
                  src={item.imageUrl || 'https://via.placeholder.com/150'}
                  alt={`Image of ${item.title}`}
                />
              </div>

              {/* Details */}
              <div className="details p-1 pl-4 pr-4">
                <h2 style={{ color: '#002f34' }} className="font-bold text-xl">
                  Price: ₹ {item.price}
                </h2>
                <p className="text-sm pt-1">
                  <span className="font-bold">Items </span>
                  {item.category}
                </p>
                <p>
                  <span className="font-bold">Title: </span>
                  {item.title}
                </p>
              </div>
            </Link>

            {/* Favorite Button */}
            {user?
              <button
              className="absolute flex justify-center items-center p-2 bg-white rounded-full top-3 right-3 cursor-pointer"
              onClick={() => handleFavorite(item)}
              aria-label={isFavorite(item.id) ? `Remove ${item.title} from favorites` : `Add ${item.title} to favorites`}
            >
              <img
                className="w-5"
                src={Favorite}
                alt="Favorite icon"
                style={{
                  filter: isFavorite(item.id)
                    ? 'invert(38%) sepia(96%) saturate(7493%) hue-rotate(356deg) brightness(102%) contrast(119%)'
                    : 'none',
                }}
              />
            </button>
  : <p> </p>



            }
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;