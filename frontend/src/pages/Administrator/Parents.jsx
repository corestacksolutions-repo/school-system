import React from 'react'
import { useNavigate } from 'react-router-dom';


const parentsData = [
  {
    id: 1,
    fullName: "Miriam Banda",
    phone: "+265 991 402 118",
    students: [
      { id: "ST0101", fullName: "Tamanda Banda", className: "Form 3A" },
      { id: "ST0102", fullName: "Kondwani Banda", className: "Form 1B" }
    ]
  },
  {
    id: 2,
    fullName: "Joseph Phiri",
    phone: "+265 882 519 704",
    students: [
      { id: "ST0103", fullName: "Chikondi Phiri", className: "Form 4A" }
    ]
  },
  {
    id: 3,
    fullName: "Dorothy Mwale",
    phone: "+265 993 628 455",
    students: [
      { id: "ST0104", fullName: "Chimwemwe Mwale", className: "Form 2A" },
      { id: "ST0105", fullName: "Tadala Mwale", className: "Form 4B" }
    ]
  },
  {
    id: 4,
    fullName: "Robert Nkhoma",
    phone: "+265 884 731 920",
    students: [
      { id: "ST0106", fullName: "Lusungu Nkhoma", className: "Form 1A" }
    ]
  },
  {
    id: 5,
    fullName: "Agnes Gondwe",
    phone: "+265 995 844 261",
    students: [
      { id: "ST0107", fullName: "Mphatso Gondwe", className: "Form 3B" },
      { id: "ST0108", fullName: "Blessings Gondwe", className: "Form 2B" }
    ]
  },
  {
    id: 6,
    fullName: "Francis Kachale",
    phone: "+265 888 950 319",
    students: [
      { id: "ST0109", fullName: "Zione Kachale", className: "Form 4A" }
    ]
  }
];





const Parents = () => {

  const navigate = useNavigate()

  return (
     <div className=''>
        {/*panel*/}
        <div className=" flex justify-between mb-6 rounded py-4">
             <div className="text-lg text-blue-950 font-semibold">
                Teachers
             </div>

             <button onClick={() => navigate('/parents/add-parent')} className="cursor-pointer bg-blue-800 white rounded px-4 py-2 rounded font-semibold text-sm text-white">
                Add new teacher
             </button>
        </div> 


        {/*overview */}
        <div className="flex gap-4 w-full mb-10">
              <div className="w-40 h-20 bg-blue-600/10 rounded">
                   
              </div>

               <div className="w-40 h-20 rounded bg-blue-600/10">
                   
              </div>

              <div className="w-40 h-20 rounded bg-blue-600/10">
                   
              </div>
        </div>


        {/*content table*/}

        <div className="w-full min-h-80 rounded bg-white">
           <div class="overflow-x-auto ">
              

               {/*list of teachers  */}
               
               <div className="min-w-[800px] w-full text-sm text-left text-gray-700 border-t border-l border-gray-300 rounded overflow-hidden">
                    {/* Header Row */}
                    <div className="grid grid-cols-[50px_1fr_1fr_1fr_0.7fr] bg-gray-100 font-semibold">
                      <div className="border-r border-b border-gray-300 px-4 py-2">#</div>
                       <div className="border-r border-b border-gray-300 px-4 py-2">Name </div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">Phone</div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">Linked Students</div>
                      <div className="border-r border-b border-gray-300 px-4 py-2 text-center">Actions</div>
                    </div>

                    {/* Data Row */}
                    {parentsData.map((data)=>
                    <div key={data.id} className="grid grid-cols-[50px_1fr_1fr_1fr_0.7fr] bg-white">
                      <div className="border-r border-b border-gray-300 px-4 py-2">
                          {data.id}
                      </div>
                      <div className="flex gap-3 items-center border-r border-b border-gray-300 px-4 py-2">
                           <div className="shrink-0 size-10 rounded-full bg-blue-600/30">
                               {/*<img src="" alt="" className="" />*/}
                                
                           </div>
                           <div className="flex flex-col">
                               <text className="">
                                  {data.fullName}
                               </text>
                           </div>
                      </div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">
                           <a href="#" className="">{data.phone}</a>  
                      </div>
                      <div className="flex flex-wrap gap-3 border-r border-b border-gray-300 px-4 py-2">
                          {/*linked students */}
                          {data.students.map((item)=>
                           <div key={item.id}  className="">
                                <p className="font-semibold text-xs">
                                  {item.fullName},
                                </p>
                                <p className="font-semibold text-xs">
                                  {item.className},
                                </p>
                            </div>

                          )}
                          
                      </div>
                      <div className="border-r border-b border-gray-300 px-4 py-2 flex items-center justify-center gap-4">
                        <button className="hidden cursor-pointer  font-normal flex  gap-4 items-center text-red-900">
                           Delete
                        </button>
                        <button className="cursor-pointer flex gap-4 items-center text-blue-900">
                           Edit
                        </button>
                      </div>
                    </div>
                    )}

                  </div>  
            </div>
            
        </div>
    </div>
  )
}

export default Parents
