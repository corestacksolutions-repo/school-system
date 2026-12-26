
import campusLifeData from "../../data/campus-life"
import {Link} from 'react-router'
import { FaArrowRight } from 'react-icons/fa';
import schoolTourVideo from "../../assets/assets_frontend/videos/school-tour.mp4"

export default function Campus() {
     return (
        <div className="w-full b g-[#f0f8ff] px-2 lg:px-6 pt-6 lg:mt-0 lg:py-10">
              <div className="w-full h-full grid lg:grid-cols-3 gap-2">
                  <div className="w-full h-full lg:col-span-2 grid lg:grid-cols-3 gap-2 ">
                        
                        {/*campus life section */}
                        <div className="w-full h-full lg:col-span-2 ">
                           <h1 className="font-semibold font-serif text-2xl my-6 text-blue-950">
                              Campus Life
                           </h1>

                           <div className="grid lg: grid-cols-2 gap mb-8 rounded overflow-hidden">
                                
                                {campusLifeData.map((item)=>
                                   <div className="w-full">
                                       <img src={item.imageSrc} alt={item.imageAlt} className="h-50 w-full" />
                                       
                                       <div className="space-y">
                                          <p className="hidden font-semibold mt">
                                             {item.title}
                                          </p>
                                          <p className="hidden font-light text-sm">
                                             {item.description}
                                          </p>
                                       </div>
                                   </div>
                                 )
                                 }
                                
                           </div>

                          <Link to='/' className='hidden lg:block flex items-center gap-2 text-yellow-800'>
                             Explore more 
                             <FaArrowRight  className='size-3'/>
                          </Link>
                     
                        </div>

                        {/*single picture */}
                        <div className="w-full h-full ">
                            <div className="h-full w-7/10 mx-auto bg-black rounded rounded-t-full overflow-hidden">
                                <img src="https://i.pinimg.com/1200x/62/34/f3/6234f38119c4844983321445756982ce.jpg" 
                                     alt="lab appratus" className="w-full h-full object-cover" />
                            </div>
                        </div>
                  </div>

                  <div className="flex flex-col justify-end gap-12 w-full h-full">
                         <p className="hidden lg:block">
                              <b className="font-semibold text-yellow-800"> Paulendo </b> provides practical and active learning experience. Alongside formal instruction,
                              students develop their skills through lab work, open discussion, technology,
                              and team athletics.
                         </p>
                        
                        <div className=" bottom-0 w-full overflow-hidden rounded">
                           <figure className="campus-card min-h-50">
                             <video
                                 controls
                                 preload="metadata"
                                 playsInline
                                 //poster={item.imageSrc}
                                // aria-label={item.imageAlt}
                                 className="w-full aspect-video object-cover rounded-xl"
                                 >
                                    <source src={schoolTourVideo} className="" />
                              </video>
                           </figure>


                         
                        </div>
                         <p className="lg:hidden">
                              <b className="font-semibold text-blue-800"> Paulendo </b> provides practical and active learning experience. Alongside formal instruction,
                              students develop their skills through lab work, open discussion, technology,
                              and team athletics.
                         </p>
                  </div>

                 <Link to='/' className='lg:hidden w-fit flex items-center gap-2 text-yellow-800 mb-12'>
                             Explore more 
                             <FaArrowRight  className='size-3'/>
                  </Link>  
              </div>
        </div>
     )
}