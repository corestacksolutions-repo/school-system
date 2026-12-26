import { FaUser } from "react-icons/fa";


export default function AdminDashboard(){
      return(
          <div className="w-full px-2 md:px-6">
              <div className="w-full">
                   {/*logo + logout section */}
                   <div className="w-full flex justify-between py-4 bg-black/10">
                         {/*logo */}
                        <div className="flex gap-2 items-center leading-tight">
                            <div className="size-10 font-semibold flex items-center justify-center p-2 rounded-full bg-yellow-700">
                                <p className="m-auto text-white">P</p>
                            </div>

                            <div className="flex flex-col leading-tight tracking-wider text-lg"> 
                                <p className="">
                                    Paulendo 
                                </p> 
                                <p className="-mt-[6px]">
                                    Acadamy
                                </p>  
                            </div>
                        </div>


                        {/*log out */}

                        <div className="flex border rounded py-2 px-4">
                              <div className="size-10 rounded-full">
                                  <FaUser className="size-6 text-black/90"/>
                              </div>

                              <p className="font-semibold">
                                 Logout
                              </p>
                        </div>
                   </div>


                   {/* */}
                   <div className="w-full grid grid-cols-4">
                       {/* nav pannel */}
                       <div className="w-full h-full bg-black/10">
                           
                       </div>

                       {/*main content */}
                       <div className="col-span-3 w-full h-[70vh] bg-black/10">


                       </div>
                   </div>
              </div>
                
          </div>
      )
}