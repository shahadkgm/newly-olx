import React from 'react'
import { Link } from 'react-router-dom'
import Favorite from '../../assets/favorite.svg'


const FavoritePage = ({items}) => {
  
  return (
    <div  className='p-10 px-5 sm:px-15 md:px-30 lg:px-40 min-h-screen' >

   <h1 style={{ color: '#002f34' }} className="text-2xl">Fresh recommendations</h1>

      <div  className='grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pt-5' >
        {items.map((item)=> (
          
          <div key={item.id}  
          style={{borderWidth: '1px', borderColor: 'lightgray'}} 
          className='relative w-full h-72 rounded-md border-solid bg-gray-50  cursor-pointer'
          >
          <Link 
           to={'/details'}  
           state={{item}}  
           key={item.id}   
           style={{ borderWidth: '1px', borderColor:'lightgrey'}}> 

            {/*  images */}
            <div  className='w-full flex justify-center p-2 overflow-hidden'>
              <img
              className='h-36 object-contain'
               src={item.imageUrl || 'https://via.placeholder.com/150'}  alt={item.title} />

            </div>
          </Link>

            {/*  details */}
            <div  className='details p-1 pl-4 pr-4 ' >
            <h1 style={{ color: '#002f34' }} className="font-bold text-xl">Price  : ₹ {item.price}</h1>
            <p className="text-sm pt-1"><span className='font-bold :'>Items   </span>{item.category}</p>
            <p className="pt-"><span className='font-bold :'>title :   </span>{item.title}</p>

         {/* Fav */}
{/* 
         <div   className='absolute flex justify-center items-center p-2 bg-white rounded-full top-3 right-3 cursor-pointer'>
          <img className='w-5' src={Favorite} alt="" onClick={()=>handleFavrite(item)}/>
         </div> */}

            </div>
          </div>

        ))}

      </div>
      
    </div>
  )
}

export default FavoritePage