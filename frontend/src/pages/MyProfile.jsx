import React, { useState } from 'react'
import { assets } from '../assets/assets'

const MyProfile = () => {

  const [userData, setUserData] = useState({
      name : "ved kumar",
      image: assets.profile_pic,
      email: 'vedkumaar@gmail.com',
      phone: '000 000 000',
      address:{
        line1: "Varanasi",
        line2: 'Uttar Pradesh' 
      },
      gender:"male",
      dob:"2004-03-01"
  }) 

  const [ isEdit, setIsEdit] = useState(true)

  return (
    <div className='max-w-3xl mx-auto bg-white px-6 py-8 rounded shadow-sm text-sm text-neutral-800'>

      <img className='w-36 rounded-full border shadow' src={userData.image} alt="" />

      {
      isEdit
      ? <input 
          className='bg-gray-50 text-3xl font-semibold max-w-60 mt-4 outline-none border-b border-gray-300 focus:border-black' 
          type="text" 
          value={userData.name}  
          onChange={e => setUserData(prev => ({...prev,name:e.target.value}))} 
        />
      : <p className='font-semibold text-3xl mt-4'>{userData.name}</p>  
      }  

      <hr className='bg-zinc-300 h-[1px] border-none my-4' />

      <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 items-start'>

        <p className='text-sm font-medium text-gray-500 col-span-2 uppercase tracking-wider'>Contact Information</p>

        <p className='text-gray-600'>Email ID:</p>
        <p className='text-blue-600 font-medium'>{userData.email}</p>

        <p className='text-gray-600'>Phone:</p>
        {
          isEdit
          ? <input 
              className='border rounded px-3 py-1 w-full max-w-xs' 
              type="text" 
              value={userData.phone}  
              onChange={e => setUserData(prev => ({...prev,phone:e.target.value}))} 
            />
          : <p className='text-blue-600 font-medium'>{userData.phone}</p>  
        }

        <p className='text-gray-600'>Address:</p>
        {
          isEdit
          ? <div className="space-y-2">
              <input 
                type="text" 
                value={userData.address.line1}  
                onChange={e => setUserData(prev => ({...prev,address: {...prev.address, line1:e.target.value} }))} 
                className="border rounded px-3 py-1 w-full max-w-xs"
              />
              <input 
                type="text" 
                value={userData.address.line2}  
                onChange={e => setUserData(prev => ({...prev,address: {...prev.address, line2:e.target.value} }))} 
                className="border rounded px-3 py-1 w-full max-w-xs"
              />
            </div>
          : <p className='leading-tight'>{userData.address.line1}<br/>{userData.address.line2}</p>
        }

      </div>

      <div className='mt-6'>
        <p className='text-sm font-medium text-gray-500 uppercase tracking-wider'>Basic Information</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 items-start'>

          <p className='text-gray-600'>Gender:</p>
          {
          isEdit
          ? <select 
              value={userData.gender}  
              onChange={e => setUserData(prev => ({...prev,gender:e.target.value}))}
              className="border rounded px-3 py-1 w-full max-w-xs"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          : <p>{userData.gender}</p>
          }

          <p className='text-gray-600'>Birthday:</p>
          {
            isEdit
            ? <input 
                value={userData.dob}  
                onChange={e => setUserData(prev => ({...prev,dob:e.target.value}))} 
                type='date' 
                className="border rounded px-3 py-1 w-full max-w-xs"
              />
            : <p>{new Date(userData.dob).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
          }
        </div>
      </div>

      <div className='mt-8 flex gap-4'>
        { 
          isEdit
          ? <button 
              onClick={() => setIsEdit(false)} 
              className='border border-blue-500 text-blue-600 px-4 py-1.5 rounded-full hover:bg-blue-50 transition'
            >
              Save information
            </button>
          : <button 
              onClick={() => setIsEdit(true)} 
              className='border border-blue-500 text-blue-600 px-4 py-1.5 rounded-full hover:bg-blue-50 transition'
            >
              Edit
            </button>
        }
      </div>

    </div>
  )
}

export default MyProfile
