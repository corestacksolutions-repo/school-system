


const Hero = () => {
    return (
        <div className="flex w-full h-[100vh] inset-0 z-0  pt-8 px-6">
            <div className="flex w-full h-[80vh] m-auto bg-black/10 rounded">
                  

                  {/*content */}
                  <div className="flex justify-between items-center my-auto left-0 w-full h-fit px-8">
                       <div className="w-full max-w-lg">
                            <h1 className="font-bold font-serif text-4xl leading-tight text-blue-950">
                                Join a team of future leaders
                                    <br/>
                                { /*the next generation.*/}
                            </h1>

                            <p className="text-lg mt-6 w-full max-">
                                Welcome to Paulendo, a learning community built on integrity, 
                                hard work, and a deep respect for knowledge.
                            </p>

                            <p className="hidden text-lg w-full max-w-[80%] mt-3">
                                Beyond examination results, our focus is on nurturing thoughtful, resilient 
                                young people-students who step out of our gates with the confidence, empathy, 
                                and intellectual foundation to thrive anywhere.
                            </p>
                       </div>


                        {/*STATS */}
                       <div className="flex flex-col gap-2 items-end w-50 h-full">
                        <div className="flex flex-col w-18 p-1 border">
                              <p className="font-semibold">
                                  200
                                  +
                              </p>
                              <p className="font-light text-sm">
                                students
                              </p>
                        </div>

                         <div className="flex flex-col w-18 p-1 border">
                              <p className="font-semibold">
                                  97%
                              </p>
                              <p className="font-light text-sm">
                               pass rate
                              </p>
                        </div>

                        <a href="#" className="w-full px-4 py-2 mt-4 text-center text-white bg-yellow-800">
                             Admission
                        </a>

                       </div>
                  </div>
            </div>
        </div>
    );
};

export default Hero;