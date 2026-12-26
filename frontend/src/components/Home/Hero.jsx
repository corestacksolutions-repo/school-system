import { FaArrowRight } from 'react-icons/fa';


const Hero = () => {
    return (
        <div className="flex w-full h-[100vh] lg:h-[100vh]  inset-0 z-0 px-2 lg:px-6 mt-12 md:mt-0">
            <div className="relative flex w-full min-h-[90vh] mt-6 rounded-t-4xl lg:rounded overflow-hidden">
                  {/*bg image */}
                  <img src="https://i.pinimg.com/736x/20/54/2e/20542e46cb947c57d0ec39fbb699fb33.jpg"
                       alt="our students having fun."
                       className="absolute inset-0 w-full h-full object-cover "
                    />
                {/*overlay */}
                <div  className="absolute inset-0 bg-gradient-to-tr from-black/70 to-black/20 w-full"/>
                  {/*content */}
                  <div className="relative flex flex-col lg:flex-row items-end lg:items-center justify-end lg:justify-between items-center lg:my-auto w-full h-full lg:h-fit px-2 md:px-8 lg:px-8">
                       <div className="w-full  lg:max-w-lg">
                            <h1 className="font-bold font-serif text-3xl lg:text-4xl leading-tight text-sky-600 lg:text-blue-600">
                                Join a community of future leaders today.
                                    <br/>
                                { /*the next generation.*/}
                            </h1>

                            <p className="text-lg text-white mt-6 w-full max-">
                                Welcome to <b className="text-yellow-700"> Paulendo </b>, a learning enviroment built on integrity, 
                                hard work, and a deep respect for knowledge.
                            </p>

                            <p className="hidden text-lg w-full max-w-[80%] mt-3">
                                Beyond examination results, our focus is on nurturing thoughtful, resilient 
                                young people-students who step out of our gates with the confidence, empathy, 
                                and intellectual foundation to thrive anywhere.
                            </p>
                       </div>


                        {/*STATS */}
                       <div className="flex flex-col gap-2 items-end w-full md:w-fit h-fit lg:h-full text-white/70 pb-6 lg:pb-0 mt-6 lg:mt-0">
                        <div className="flex flex-col items-center w-18 p-1 border border-dotted">
                              <p className="  font-semibold">
                                  200
                                  +
                              </p>
                              <p className="font-light text-sm">
                                students
                              </p>
                        </div>

                         <div className="flex flex-col items-center w-18 p-1 border border-dotted">
                              <p className="font-semibold">
                                  97%
                              </p>
                              <p className="font-light text-sm">
                               pass rate
                              </p>
                        </div>

                        <a href="#" className="flex gap-4 justify-etween end whitespace-nowrap items-center w-full px-4 py-2 mt-4 text-center text-white bg-yellow-800 rounded">
                             <div className="border border-white/60 p-1 rounded"> 
                                <FaArrowRight  className='size-3'/>
                             </div>
                             Talk to Admin
                             
                             
                        </a>

                       </div>
                  </div>
            </div>
        </div>
    );
};

export default Hero;