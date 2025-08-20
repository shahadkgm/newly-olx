

import {  doc, updateDoc } from 'firebase/firestore';
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { auth, fireStore } from '../firebase/firebase';
import { toast } from 'react-toastify';
import { useAuthState } from 'react-firebase-hooks/auth';

function Edit() {
    const location=useLocation();
    const {item}=location.state||{}
    const [price,setPrice]=useState(item?.price||"")
    const [title,setTitle]=useState (item?.title||'')
    const [description,setdescription]=useState(item?.description||'')
    const[category,setCategory]=useState(item?.category||"")
    console.log( "item  in edit",item)
    const navigate=useNavigate()
    const [user]=useAuthState(auth)
    console.log("useruid",user)
    
    const HandleSubmit=async(e)=>{
      e.preventDefault()
      console.log("uid from userEdit",user.uid)

        // const trimmedTitle=title.trim();
        // const trimmedCategory=category.trim();
        // const trimmedPrice=price.trim()
        // const trimmedDescription=description.trim()
        // if(!trimmedCategory||!trimmedTitle||trimmedPrice||trimmedDescription){
        //     toast.
        // }
        try {
            const docRef=doc(fireStore,"products",item.id)

           await updateDoc(docRef,{
               title,
               category,
               price,
               description,
               userId: user.uid,
               userName:item.userName,
               createAt:new Date().toDateString()

            })
            .then((res)=>console.log(res))
            console.log("saved succusfully")
            navigate("/")
            
        } catch (error) {
            console.log("error from edit",error)
        } 
    }
  return (
    <div>
        <div className='flex justify-between pt-16'>
<div>

        </div>

    <div className='bg-amber-300 width-md '>
        <p className='text-2xl font-bold text-center'>EDIT PAGE</p>
        <form onSubmit={HandleSubmit} >
        <ul>
            <li> 
                <div>
                <h1 className='text-2xl mb-5  '>price</h1>
               </div>
            <input type="number" onChange={(e)=>setPrice(e.target.value)} value={price} placeholder={item?.price} />
           </li>
            <li>
              <p className='text-2xl mb-5 '>title</p>
              <input type="text" onChange={(e)=>setTitle(e.target.value)} value={title} placeholder="Enter title"  />
           </li>
            <li>
              <p className='text-2xl mb-3 '>category</p>
              <input type="text" onChange={(e)=>setCategory(e.target.value)} value={category} placeholder={item?.category} />
           </li>
            <li>
              <p className='text-2xl mb-3'>DESCRIPTION</p>
              <input type="text" onChange={(e)=>setdescription(e.target.value)} value={description} placeholder={item?.description} />
            </li>


     </ul>
        <div>

        <button className='bg-green-700 ml-20 mt-5 rounded text-2xl mb-4'  type='submit' >save </button>
        </div>

      </form>
    </div>
    <div>

    </div>
        </div>
        
    </div>
  )
}

export default Edit