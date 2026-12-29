import { User, Users } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from "react";





const Teachers = () => {

  const navigate = useNavigate()

  const {
    adminToken,
    getAllTeachers,
    teachers,
    setTeachers,
    removeEntry
  } = useContext(AdminContext)

  console.log(`from teachers component: `, teachers.length)

  useEffect(() => {
    getAllTeachers()
  }, [adminToken])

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
            


      {/* Summary Cards */}
      <div className="flex flex-wrap gap-3 my-6">

        <div className="hidden lex items-center gap-3 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
          <div className="p-3 bg-blue-50 rounded-lg">
           { /*<TrendingUp size={28} className="text-blue-500" /> */}
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-600">20</p>
            <p className="text-gray-400"></p>
          </div>
        </div>

        <div className="hidden lex items-center gap-3 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
          <div className="p-3 bg-yellow-50 rounded-lg">
            {/**<Trophy size={28} className="text-yellow-500" />*/}
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-600">Ray</p>
            <p className="text-gray-400">Best Performer</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
          <div className="p-3 bg-green-50 rounded-lg">
            <Users size={28} className="text-green-500" />
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-600">
              {teachers.length}
            </p>
            <p className="text-gray-400">Total Teachers</p>
          </div>
        </div>

      </div>

        {/*content table*/}

        <div className="w-full min-h-80 rounded bg-white">
           <div class="overflow-auto ">
              

               {/*list of teachers  */}
               
               <div className="min-w-[800px] lg:max-h-[90vh] w-full text-sm text-left text-gray-700 border  rounded">
                    {/* Header Row */}
                    <div className="grid grid-cols-[50px_1fr_1fr_1fr_1fr_0.7fr] bg-gray-100 font-semibold">
                      <div className=" border-b border-gray-500 px-4 py-2 font-semibold">#</div>
                       <div className=" border-b border-gray-500 px-4 py-2 font-semibold">Name </div>
                      <div className=" border-b border-gray-500 px-4 py-2 font-semibold">ID</div>
                      <div className=" border-b border-gray-500 px-4 py-2 font-semibold">Phone</div>
                      <div className=" border-b border-gray-500 px-4 py-2 font-semibold">Classes</div>
                      <div className=" border-b border-gray-500 px-4 py-2 text-center font-semibold">Actions</div>
                    </div>

                    {/* Data Row */}
                    {teachers.map((data, index)=>
                    <div className="grid grid-cols-[50px_1fr_1fr_1fr_1fr_0.7fr] bg-white">
                      <div className=" border-b border-gray-300 px-4 py-2">
                          {index+1}
                      </div>
                      <div className="flex gap-3 items-center border-b border-gray-300 px-4 py-2">
                           <div className="flex shrink-0 border border-yellow-600/10 size-10 rounded-full bg-yellow-700/10">
                               {/*<img src="" alt="" className="" />*/}
                               <User className="m-auto size-5"/>
                                
                           </div>
                           <div className="flex flex-col">
                               <text className="">
                                  {data.name}
                               </text>
                               {/* {teachersData.map((dpt, z) => (
                                <text key={z} className="text-[12px] font-light">
                                  {dpt.department}
                                </text>
                               ))
                                }  */}
                           </div>
                      </div>
                      
                          <div className=" border-b border-gray-300 px-4 py-2">
                           {data.teacherUID}
                          </div>
                     
                      <div className=" border-b border-gray-300 px-4 py-2">
                           <a href="#" className="">{data.phone}</a>  
                      </div>
                      <div className="flex flex-wrap gap-3  border-b border-gray-300 px-4 py-2">
                          {/*classes */}
                          {data.assignedClasses.map((item, i)=>(
                            <p key={i} className="font-semibold text-xs">
                               {item},
                            </p>
                          )
                          )}
                          
                      </div>
                      <div className="border-b border-gray-300 px-4 py-2 flex items-center justify-center gap-4">
                        <button 
                          onClick={() => removeEntry(data._id, 'teacher')}
                          className="cursor-pointer  font-normal flex  gap-4 items-center text-red-900"
                        >
                           Delete
                        </button>
                        {/* <button className="cursor-pointer flex gap-4 items-center text-blue-900">
                           Edit
                        </button> */}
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




{/*data */}
// const teachersData = [
//   {
//     id: 1,
//     fullName: "Grace Banda",
//     department: "Science",
//     idNumber: "TX0001",
//     classes: ["Form 3A", "Form 4B"],
//     phoneNumber: "+265 991 204 511"
//   },
//   {
//     id: 2,
//     fullName: "Daniel Phiri",
//     department: "Mathematics",
//     idNumber: "TX0002",
//     classes: ["Form 2A", "Form 4A"],
//     phoneNumber: "+265 882 319 408"
//   },
//   {
//     id: 3,
//     fullName: "Chisomo Mwale",
//     department: "English",
//     idNumber: "TX0003",
//     classes: ["Form 1B"],
//     phoneNumber: "+265 993 482 190"
//   },
//   {
//     id: 4,
//     fullName: "Patrick Nkhoma",
//     department: "Computer Studies",
//     idNumber: "TX0004",
//     classes: ["Form 3B", "Form 4A"],
//     phoneNumber: "+265 884 551 723"
//   },
//   {
//     id: 5,
//     fullName: "Thandiwe Gondwe",
//     department: "Humanities",
//     idNumber: "TX0005",
//     classes: ["Form 1A", "Form 2B"],
//     phoneNumber: "+265 995 612 334"
//   },
//   {
//     id: 6,
//     fullName: "Samuel Kachale",
//     department: "Physical Education",
//     idNumber: "TX0006",
//     classes: ["Form 2A"],
//     phoneNumber: "+265 888 740 912"
//   },
//   {
//     id: 7,
//     fullName: "Ester Mhone",
//     department: "Science",
//     idNumber: "TX0007",
//     classes: ["Form 1A", "Form 3A"],
//     phoneNumber: "+265 997 823 456"
//   },
//   {
//     id: 8,
//     fullName: "Victor Chirwa",
//     department: "Agriculture",
//     idNumber: "TX0008",
//     classes: ["Form 2B", "Form 4B"],
//     phoneNumber: "+265 881 905 647"
//   }
// ];
