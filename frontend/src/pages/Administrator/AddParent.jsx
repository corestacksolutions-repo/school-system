import {ArrowLeft, PlusIcon } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import {Link } from 'react-router'
import { assets } from "../../assets/assets_admin/assets";
import {
  UserRound,
  Users,
  MapPin,
  BookOpen,
  House,
  Camera,
  GraduationCap,
} from "lucide-react";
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

  {/*student profile */}
  const [studentImg, setStudentImg] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    if (!studentImg) {
      setImagePreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(studentImg);
    setImagePreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [studentImg]);




  return (
    <div className="flex w-full min-h-[90vh]">
        <div className="w-full lg:w-[80%] h-fit py-6 rounded m-auto">
                <h1 className="text-center font-bold text-lg text-blue-950 mb-6 ">
                    New Parent
                </h1>
                  {/**back */}
                  <Link to="http://localhost:5173/parents" className="flex items-center gap-1 text-yellow-700 font-semibold mb-6"> 
                     <ArrowLeft className='size-4'/>
                     Back
                  </Link>
                {/*form*/}
                <form action="" className="shadow border border-black/10 rounded px-3 py-6">


                   {/* Student Photograph */}
                  <div className="flex items-center gap-4 mb-8 text-gray-500">
                  <label htmlFor="student-img" className="cursor-pointer">
                        <div className="relative">
                        <img
                        className="shrink-0 size-15 object-cover bg-gray-100 rounded-full border"
                        src={imagePreview || assets.upload_area}
                        alt="Student"
                        />

                        <div className="absolute bottom-0 right-0 bg-[#5F6FFF] text-white p-1.5 rounded-full">
                        <Camera size={14} />
                        </div>
                        </div>
                  </label>

                  <input
                        type="file"
                        id="student-img"
                        accept="image/*"
                        hidden
                        onChange={(e) => {
                        const file = e.target.files?.[0];

                        if (file) {
                        setStudentImg(file);
                        }
                        }}
                  />

                  <div>
                        <p className="font-medium text-gray-700">
                        Student Photograph
                        </p>
                        <p className="text-sm text-gray-400">
                        Upload a clear student profile picture.
                        </p>
                  </div>
                  </div> 

                    {/*student section */} 
                    <div className="flex flex-col lg:flex-row gap-6 text-gray-600">   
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
                          {/*national id*/}
                          <div className="relative border border-black/20 h-40 rounded-3xl p-4">
                              <fieldset className="absolute flex flex-col gap-2 font-normal tracking-wide ">
                                    <label htmlFor="" className="text-sm font-semibold">
                                      National ID
                                    </label>
                                     <input
                                          type="file"
                                          id="student-img"
                                          accept="image/*"
                                          className=''    
                                    />
                              </fieldset>  
                          </div>
                    </div>
                </div>  


                {/*form submit */}   
                <div className="flex justify-end w-full">
                  <button className=" cursor-pointer flex items-center gap-2 w-fit px-4 py-2 text-white bg-blue-900 hover:bg-blue-950 rounded-3xl text-center my-6 ">
                        <PlusIcon className='size-4'/>   
                        Add parent
                  </button>    
                </div>         
                </form>
        </div>
    </div>
  )
}



export default AddParent