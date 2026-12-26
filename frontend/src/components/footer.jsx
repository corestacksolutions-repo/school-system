
import { Link } from "react-router-dom";
export default function Footer() {
           const currentYear = new Date().getFullYear();


           return (
            <footer className="w-full bg-blue-900 px-2 py-6 lg:P-6">
                 
                    {/*logo */} 
                     <div className="h-full">
                        <nav className="w-full lg:w-fit mx-auto text-white flex items-center justify-center gap-x-3 gap-y-2 flex-wrap lg:gap-x-6 items-center tracking-wider">
                           <Link className="px-3 py- border border-white/40 text-white/50 rounded-full">
                              Academics
                           </Link>

                           <Link className="px-3 py- border border-white/40 text-white/50 rounded-full">
                              News & Events
                           </Link>

                           <Link className="px-3 py- border border-white/40 text-white/50 rounded-full">
                              Our school
                           </Link >

                           <Link className="px-3 py- border border-white/40 text-white/50 rounded-full">
                              Library
                           </Link>

                           <Link className="px-3 py- border border-white/40 text-white/50 rounded-full">
                              Sports
                           </Link>
                    </nav>

                    <hr className="text-white/20 my-6"/>
                    <nav className="w-fit mx-auto text-white flex gap-2 items-center mt-4 tracking-wider">
                           <Link className="flex items-center justify-center size-10 bg-white/40">
                              FB
                           </Link>

                            <Link className="flex items-center justify-center size-10 bg-white/40">
                              IG
                           </Link>

                            <Link className="flex items-center justify-center size-10 bg-white/40">
                              In
                           </Link>

                            <Link className="flex items-center justify-center size-10 bg-white/40">
                              Wa
                           </Link>
                    </nav>

                    <div className="w-fit mx-auto flex gap-2 items-center mt-6 leading-tight">
                       <div className="size-10 mx-auto font-semibold flex items-center justify-center p-2 rounded full bg-yellow-700">
                          <p className="m-auto text-slate-950 font-bold">P</p>
                       </div>


                       <p className="flex flex-col leading-tight tracking-wider text-slate-950 font-semibold">
                           
                           <p className="">
                                Paulendo 
                           </p> 
                           <p className="-mt-[6px]">
                                Acadamy
                           </p> 
                           
                       </p>
                   </div>
                    </div>
               
            </footer>
           )
        }

                