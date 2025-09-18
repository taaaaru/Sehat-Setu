import { createContext } from "react";

const DoctorContext = createContext()

 const DoctorContextProvider = (props) => {


     return(
         <DoctorContext.Provider>
       
          {props.Children}

        </DoctorContext.Provider>
     ) 

}

export default DoctorContextProvider
