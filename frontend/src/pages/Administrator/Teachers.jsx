import { useNavigate } from "react-router-dom";



{/*data */}
const teachersData = [
  {
    id: 1,
    fullName: "Grace Banda",
    department: "Science",
    idNumber: "TX0001",
    classes: ["Form 3A", "Form 4B"],
    phoneNumber: "+265 991 204 511"
  },
  {
    id: 2,
    fullName: "Daniel Phiri",
    department: "Mathematics",
    idNumber: "TX0002",
    classes: ["Form 2A", "Form 4A"],
    phoneNumber: "+265 882 319 408"
  },
  {
    id: 3,
    fullName: "Chisomo Mwale",
    department: "English",
    idNumber: "TX0003",
    classes: ["Form 1B"],
    phoneNumber: "+265 993 482 190"
  },
  {
    id: 4,
    fullName: "Patrick Nkhoma",
    department: "Computer Studies",
    idNumber: "TX0004",
    classes: ["Form 3B", "Form 4A"],
    phoneNumber: "+265 884 551 723"
  },
  {
    id: 5,
    fullName: "Thandiwe Gondwe",
    department: "Humanities",
    idNumber: "TX0005",
    classes: ["Form 1A", "Form 2B"],
    phoneNumber: "+265 995 612 334"
  },
  {
    id: 6,
    fullName: "Samuel Kachale",
    department: "Physical Education",
    idNumber: "TX0006",
    classes: ["Form 2A"],
    phoneNumber: "+265 888 740 912"
  },
  {
    id: 7,
    fullName: "Ester Mhone",
    department: "Science",
    idNumber: "TX0007",
    classes: ["Form 1A", "Form 3A"],
    phoneNumber: "+265 997 823 456"
  },
  {
    id: 8,
    fullName: "Victor Chirwa",
    department: "Agriculture",
    idNumber: "TX0008",
    classes: ["Form 2B", "Form 4B"],
    phoneNumber: "+265 881 905 647"
  }
];


const Teachers = () => {

  const navigate = useNavigate()

  return (
    <div className=''>
        {/*panel*/}
        <div className=" flex justify-between mb-6 rounded py-4">
             <div className="text-lg text-blue-950 font-semibold">
                Teachers
             </div>

             <button onClick={() => navigate('/teachers/add-teacher')} className="cursor-pointer bg-blue-800 white rounded px-4 py-2 rounded font-semibold text-sm text-white">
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
                    <div className="grid grid-cols-[50px_1fr_1fr_1fr_1fr_0.7fr] bg-gray-100 font-semibold">
                      <div className="border-r border-b border-gray-300 px-4 py-2">#</div>
                       <div className="border-r border-b border-gray-300 px-4 py-2">Name </div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">ID</div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">Phone</div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">Classes</div>
                      <div className="border-r border-b border-gray-300 px-4 py-2 text-center">Actions</div>
                    </div>

                    {/* Data Row */}
                    {teachersData.map((data)=>
                    <div className="grid grid-cols-[50px_1fr_1fr_1fr_1fr_0.7fr] bg-white">
                      <div className="border-r border-b border-gray-300 px-4 py-2">
                          {data.id}
                      </div>
                      <div className="flex gap-3 items-center border-r border-b border-gray-300 px-4 py-2">
                           <div className="shrink-0 border border-black/20 size-10 rounded-full bg-yellow-600/10">
                               {/*<img src="" alt="" className="" />*/}
                                
                           </div>
                           <div className="flex flex-col">
                               <text className="">
                                  {data.fullName}
                               </text>
                               <text className="text-[12px] font-light">
                                  {data.department}
                                </text> 
                           </div>
                      </div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">
                           {data.idNumber}
                      </div>
                      <div className="border-r border-b border-gray-300 px-4 py-2">
                           <a href="#" className="">{data.phoneNumber}</a>  
                      </div>
                      <div className="flex flex-wrap gap-3 border-r border-b border-gray-300 px-4 py-2">
                          {/*classes */}
                          {data.classes.map((item)=>
                            <p className="font-semibold text-xs">
                               {item},
                            </p>

                          )}
                          
                      </div>
                      <div className="border-r border-b border-gray-300 px-4 py-2 flex items-center justify-center gap-4">
                        <button className="cursor-pointer  font-normal flex  gap-4 items-center text-red-900">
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

export default Teachers
