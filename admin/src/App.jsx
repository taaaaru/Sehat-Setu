import React from 'react'
import Login from './pages/Login'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { DoctorContext } from './context/DoctorContext';
import { AdminContext } from './context/AdminContext';

const App = () => {

   
    const { dToken } = useContext(DoctorContext)
  const { aToken } = useContext(AdminContext)

  return aToken ? (
    <div>
      <ToastContainer />
       
    </div> 
  ) : (
     <>
        <ToastContainer />
        <Login/>  
      </>
  )
}

export default App


