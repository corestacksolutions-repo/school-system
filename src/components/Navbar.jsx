
import { Link } from "react-router-dom";

const Navbar = () => {
      
    return (
        <header className={`fixed top-0 w-full z-50 lg: 0' : 'lg:opac ity-0 lg:-t ranslate-y-full'} transition-all delay-300 duration-1000`}>
              <div className="w-full flex justify-between p-4 px-6 text-blue-900">
                   <div className="flex gap-2 items-center leading-tight">
                       <div className="size-10 font-semibold flex items-center justify-center p-2 rounded-full bg-yellow-700">
                          <p className="m-auto text-white">P</p>
                       </div>


                       <p className="flex flex-col leading-tight tracking-wider text-lg">
                           
                           <p className="">
                                Paulendo 
                           </p> 
                           <p className="-mt-[6px]">
                                Acadamy
                           </p> 
                           
                       </p>
                       
                   </div>

                    <nav className="flex gap-6 items-center tracking-wider">
                           <Link>
                              Academics
                           </Link>
                           <Link>
                              Academics
                           </Link>
                           <Link>
                              Academics
                           </Link>
                           <Link>
                              Academics
                           </Link>
                           <Link>
                              Academics
                           </Link>
                    </nav>

                   <Link to='/' className="px-4 p-1 bg-blue-900 text-white font-light hover:bg-blue-900">
                      Log In
                   </Link>
              </div>
        </header>
    );
};

export default Navbar;