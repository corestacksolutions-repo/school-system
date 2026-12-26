import {ArrowLeft } from 'lucide-react'
import React, { useState } from 'react'
import {Link } from 'react-router'
const AddParent = () => {

  const [formData, setFormData] = useState({
      firstName:'',
      lastName:'',
      phone:'',
      email:'',
      gender:'',
      birthDate:'',
      relationShipType:'',
      homeDistrict:'',
      homeVillage:'',
      TA:'',
      profileImage:'',
      nationalID:''
  })

  {/*hanlde form data */}

  const handleFormData = (e)=>{
      const [name, value] = e.target
      
      setFormData(prev=>({
          ...prev,
          [name]:value
      }))

      console.log(formData)
  }




  return (
    <div className="flex w-full min-h-[90vh]">
        <div className="w-full lg:w-[80%] h-fit p-6 rounded m-auto">
                <h1 className="text-center font-bold text-lg text-blue-950 mb-6 ">
                    New Parent
                </h1>
                  {/**back */}
                  <Link to="http://localhost:5173/parents" className="flex items-center gap-1 text-yellow-700 font-semibold mb-6"> 
                     <ArrowLeft className='size-4'/>
                     Back
                  </Link>
                {/*form*/}
                <form action="" className="shadow border border-black/10 rounded p-6">
                    {/*student section */} 
                    <div className="grid md:grid-cols-2 gap-6 text-gray-600">   
                      <div className="w-full space-y-4">
                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    First Name
                                </label>
                                <input
                                      type="text" 
                                      className="w-full border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder="e.g ishmael"
                                      
                                /> 
                          </fieldset>

                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Last Name
                                </label>
                                <input 
                                      type="text" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder="e.g smart"
                                      
                                /> 
                          </fieldset>

                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Gender
                                </label>
                                <input type="text" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder="male"
                                     
                                /> 
                          </fieldset>

                         <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Date of birth
                                </label>
                                <input type="date" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder=""
                                     
                                /> 
                          </fieldset>

                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Registred Date
                                </label>
                                <input type="date" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder=""
                                     
                                /> 
                          </fieldset>

                           <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Relation Type
                                </label>
                                <input type="text" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder="eg. Son"
                                     
                                /> 
                          </fieldset>

                    </div>

                    <div className="w-full space-y-4">
                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Phone
                                </label>
                                <input type="text" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder="0981457256"
                                      
                                /> 
                          </fieldset>
                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Email
                                </label>
                                <input type="mail" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder="joejodo@gmail.com"
                                     
                                /> 
                          </fieldset>
                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Home District
                                </label>
                                <input type="text" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder="Blantyre"
                                     
                                /> 
                          </fieldset>

                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Home Village/Township
                                </label>
                                <input type="text" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder="Soche East"
                                      required
                                      
                                /> 
                          </fieldset>

                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    TA
                                </label>
                                <input type="text" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder="Kapeni"
                                      required
                                      
                                /> 
                          </fieldset> 

                           <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Profile Picture
                                </label>
                                <input type="file" 
                                       accept='image'
                                       required
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder=""
                                      
                                /> 
                          </fieldset> 

                           <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    National ID
                                </label>
                                <input type="file" 
                                       accept='image' 
                                       required
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder=""
                                /> 
                          </fieldset>  
                    </div>
                </div>  


                {/*form submit */}   
                <button className="w-full py-2 font-semibold text-white bg-blue-900 hover:bg-blue-950 rounded text-center my-6 ">
                       Add Now
                </button>             
                </form>
        </div>
    </div>
  )
}



export default AddParent