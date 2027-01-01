
import { Link, useNavigate } from "react-router-dom";
import { assets } from '../assets/assets_frontend/assets.js' 
import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";

const Navbar = () => {

      const navigate = useNavigate()

      const {
         setUserState,
         userState
      } = useContext(AppContext)


      const setUser = (user) => {
         console.log(user)
         setUserState(user)
         navigate('/login')
      }
      
    return (
        <header className={`w-full z-50 lg: 0' : 'lg:opac ity-0 lg:-t ranslate-y-full'} transition-all delay-300 duration-1000`}>
              <div className="w-full flex justify-between p-4 px-6 text-blue-900">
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

                    {/* <nav className="hidden lg:flex gap-6 items-center tracking-wider">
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
                    </nav> */}

                   {/* <Link to='/' className="px-4 p-1 bg-blue-900 text-white font-light hover:bg-blue-900">
                      Log In
                   </Link> */}

                  <div className='flex items-center gap-2 cursor-pointer group relative px-4 p-1 bg-blue-900 text-white font-light hover:bg-blue-900'>
                     {/* <img className='w-8 h-8 object-center rounded-full' src={userData.image} alt="Profile" /> */}
                     <p>
                        Login as
                     </p>
                     <img className='w-2.5' src={assets.dropdown_icon} alt="Dropdown" />

                     <div className="absolute top-0 right-0 py-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block">
                        <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4">
                              <p onClick={() => setUser('Admin')} className='hover:text-black cursor-pointer'>Adminstrator</p>
                              <p onClick={() => setUser('Teacher')} className='hover:text-black cursor-pointer'>Teacher</p>
                              <p onClick={() => setUser('Parent')} className='hover:text-black cursor-pointer'>Parent</p>
                              <p onClick={() => setUser('Student')} className='hover:text-black cursor-pointer'>Student</p>
                        </div>
                     </div>
                  </div>
              </div>
        </header>
    );
};

export default Navbar;