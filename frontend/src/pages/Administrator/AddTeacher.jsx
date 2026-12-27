import {ArrowLeft } from 'lucide-react'
import React from 'react'
import {Link } from 'react-router'
const AddTeacher = () => {
  return (
    
    <div className="flex w-full min-h-[90vh]">
        <div className="w-full lg:w-[80%] h-fit p-6 rounded m-auto">
                <h1 className="text-center font-bold text-lg text-blue-950 mb-6 ">
                    New Teacher
                </h1>
                  {/**back */}
                  <Link to="http://localhost:5173/teachers" className="flex items-center gap-1 text-yellow-700 font-semibold mb-6"> 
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
                                <input type="text" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder="e.g ishmael"
                                      
                                /> 
                          </fieldset>

                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Last Name
                                </label>
                                <input type="text" 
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
                                    Assigned Class/es
                                </label>
                                <select name="" id="" className=" border rounded border-black/10 p-2 outline-none focus:outline-none">
                                    <option value="" className="">Form one</option>
                                    <option value="" className="">Form two</option>
                                    <option value="" className="">Form three</option>
                                    <option value="" className="">Form four</option>
                                </select>
                          </fieldset>

                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Assigned subjects
                                </label>
                                <select name="" id="" className="border rounded border-black/10 p-2 outline-none focus:outline-none">
                                    <option value="" className="">English</option>
                                    <option value="" className="">Mathematics</option>
                                    <option value="" className="">Biology</option>
                                    <option value="" className="">Chemistry</option>
                                    <option value="" className="">Physics</option>
                                    <option value="" className="">Computer studies</option>
                                    <option value="" className="">Geography</option>
                                    <option value="" className="">History</option>
                                </select>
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
                                      
                                /> 
                          </fieldset>

                          <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    TA
                                </label>
                                <input type="text" 
                                      className="border rounded border-black/10 p-2 outline-none focus:outline-none" 
                                      placeholder="Kapeni"
                                      
                                /> 
                          </fieldset> 

                           <fieldset className="flex flex-col gap-2 font-normal tracking-wide ">
                                <label htmlFor="" className="text-sm">
                                    Profile Picture
                                </label>
                                <input type="file" 
                                       accept='image'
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

export default AddTeacher
