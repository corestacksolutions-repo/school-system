import React from 'react'
import { FaEdit, FaTrash } from 'react-icons/fa'
import { IoTrash } from 'react-icons/io5'
import { RiEditLine } from 'react-icons/ri'
import { TbTrashX } from 'react-icons/tb'

const Teachers = () => {
  return (
    <div className=''>
        {/*panel*/}
        <div className=" flex justify-between mb-6 rounded py-4">
             <div className="text-lg text-blue-950 font-semibold">
                Teachers
             </div>

             <button className="cursor-pointer bg-blue-800 white rounded px-4 py-2 rounded font-semibold text-sm text-white">
                Add new teacher
             </button>
        </div> 


        {/*content table*/}

        <div className="w-full min-h-80 rounded bg-white">
           <div class="overflow-x-auto ">
              {/**list of teachers on mobile */}
              <div className="lg:hidden grid grid-cols-2 gap-3">
                   <div className="flex flex-col gap-3 border-r border-b border-gray-300 p-2">
                        <div className="border size-10 rounded-full bg-gray-100">
                            {/*<img src="" alt="" className="" />*/}
                            
                        </div>
                        <div className="flex flex-col">
                            <text className="">Smart Kaunda</text>
                            <text className="text-[12px] font-light">Science department</text> 
                        </div>
                        
                        <div className="text-sm">
                          <span className="flex items-center gap-2 ">
                            <small className="font-semibold">ID : </small>
                            <small className="">TX02VT...</small>
                          </span>
                          <span className="text- flex items-center gap-2 ">
                              <small className="font-semibold">Phone : </small>
                              <small className="text-[10px]">+265981457286</small>
                          </span>

                          <div className=" ">
                              <small className="font-semibold"> Asigned classes: </small>
                              <ul className="ml-4 -space-y-1">
                                  <li className=""> Form one</li>
                                    <li className="">Form two</li>
                              </ul>
                          </div>
                        </div>
                        
                </div>
                  
              </div>
              

               {/*list of teachers on desktop */}
               <div className="hidden lg:block w-full text-sm text-left text-gray-700 border-t border-l border-gray-300 rounded overflow-hidden">
                    {/* Header Row */}
                    <div className="grid grid-cols-[50px_1fr_1fr_1fr_1fr_0.5fr] bg-gray-100 font-semibold">
                      <div className="border-r border-b border-gray-300 px-4 py-2">#</div>
                       <div className="border-r border-b border-gray-300 px-4 py-2">Name </div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">ID</div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">Phone</div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">Classes</div>
                      <div className="border-r border-b border-gray-300 px-4 py-2 text-center">Actions</div>
                    </div>

                    {/* Data Row */}
                    <div className="grid grid-cols-[50px_1fr_1fr_1fr_1fr_0.5fr] bg-white">
                      <div className="border-r border-b border-gray-300 px-4 py-2">
                          1
                      </div>
                      <div className="flex gap-3 items-center border-r border-b border-gray-300 px-4 py-2">
                           <div className="border size-10 rounded-full bg-gray-100">
                               {/*<img src="" alt="" className="" />*/}
                                
                           </div>
                           <div className="flex flex-col">
                               <text className="">Smart Kaunda</text>
                               <text className="text-[12px] font-light">Science department</text> 
                           </div>
                      </div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">
                           TX04...
                      </div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">
                           <a href="#" className="">+265 981 457 286</a>  
                      </div>
                      <div className="flex flex-wrap gap-3 border-r border-b border-gray-300 px-4 py-2">
                          <p className="">
                              Form one ,
                          </p>
                          <p className="">
                              Form two
                          </p> ,
                      </div>
                      <div className="border-r border-b border-gray-300 px-4 py-2 flex items-center justify-center gap-4">
                        <button className="cursor-pointer flex  gap-4 items-center text-red-900 border p-1 rounded-md">
                          <TbTrashX className="size-5" />
                          <span className="font-light hidden">Delete</span>
                        </button>
                        <button className="cursor-pointer flex gap-4 items-center text-gray-900 p-1 border rounded-md">
                          <RiEditLine className="size-5" />
                          <span className="font-light hidden">Edit</span>
                        </button>
                      </div>
                    </div>
                  </div>  
                  
            </div>
        </div>
    </div>
  )
}

export default Teachers
