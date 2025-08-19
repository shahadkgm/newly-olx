import Navbar from "../Navbar/Navbar"
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import {  ItemsContext } from '../Context/Item';
import Login from "../Modal/Login";
import Sell from "../Modal/Sell";
import { auth } from "../firebase/firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import {  doc, deleteDoc } from 'firebase/firestore';
import { fireStore } from "../firebase/firebase";



const Details = () => {
    const navigate=useNavigate()
  const location = useLocation(); 
  const { item } = location.state || {}; 
   const [user]=useAuthState(auth)
  const [openModal, setModal] = useState(false);
  const [openModalSell, setModalSell] = useState(false);
  const itemsCtx= ItemsContext();

  const toggleModal = () => setModal(!openModal);
  const toggleModalSell = () => setModalSell(!openModalSell);

  const handleEdit=(item)=>{
      console.log("id from itemedit",item)
      navigate("/Edit",{state:{item}})
  }


  const handleDelete=async(item)=>{
    if (!window.confirm("Are you sure you want to delete this item?")) return;

        const docRef=doc(fireStore,"products",item.id)
        try {
         await deleteDoc(docRef) 

          console.log("deleted succussfully")
          navigate("/")
            } catch (error) {
          console.error("error from delete in details",error)
          }       
 
          }

  return (
      <div>
          <Navbar toggleModalSell={toggleModalSell} toggleModal={toggleModal} />
          <Login toggleModal={toggleModal} status={openModal} />

          <div className="grid gap-0 sm:gap-5 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 p-10 px-5 sm:px-15 md:px-30 lg:px-40 border border-black bg-slate-100 ">
              <div className="border-2 w-full rounded-lg flex justify-center overflow-hidden h-96">
               
                  <img className="object-cover" src={item?.imageUrl} alt={item?.title} />
              </div>
              <div className="flex flex-col relative w-full bg-slate-200 ">
           
                  <p className="p-1 pl-0 text-3xl font-bold"> <span className="font-bold text-amber-600">PRICE:</span>₹ {item?.price}</p>
                  <p className="p-1 pl-0  text-2xl"><span className="font-bold text-amber-600">CATEGORIES:</span>{item?.category}</p>
                  <p className="p-1 pl-0 text-xl font-bold"><span className="font-bold text-amber-600">ITEMS:</span>{item?.title}</p>
                  <p className="p-1 pl-0 sm:pb-0 break-words text-ellipsis overflow-hidden w-full">
                    <span className="font-bold text-amber-600">DESCRIPTION:</span>
                      {item?.description}
                  </p>
                  <div className="w-full relative sm:relative md:absolute bottom-0 flex justify-between">
                      <p className="p-1 pl-0 font-bold">Seller: {item?.userName}</p>
                      <p className="p-1 pl-0 text-sm">{item?.createdAt}</p>
                  </div>
                    {user?

                     <div className='mt-5'>
                    <button className="bg-green-500 text-xl rounded mr-3 " onClick={()=>handleEdit(item)}>  
                      <span className='mr-4 ml-4'>
                      Edit
                      </span >  
                      </button>
                   <button className="bg-red-500 text-xl rounded  " onClick={()=>handleDelete(item)}>
                    
                     <span className='mr-4 ml-4'>
                      DELETE
                      </span >  
                    </button>

                  </div>
                  
                                 : 
                  <p>editing not allowed</p>
                    }
                 
              </div>
          </div>

          <Sell setItems={(itemsCtx ).setItems} toggleModal={toggleModalSell} status={openModalSell} />
      </div>
  );
};

export default Details