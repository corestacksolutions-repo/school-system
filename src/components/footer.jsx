

export default function Footer() {
           const currentYear = new Date().getFullYear();


           return (
            <footer className="relative w-full h-50 text-white pb-10">

                <footer className="w-[92%] lg:w-[85%] mx-auto flex flex-col md:flex-row items-center gap-y-6 justify-between mt-8 border-t border-white/10 py-2">
                    <div className="text-white/30 italic text-[0.9rem] flex items-center justify-end px-2">
                      © {currentYear} Eden of Life. All rights reserved.
                    </div>
                </footer>

                <div className="hidden absolute left-1/2 -translate-x-1/2 text-white/10 whitespace-nowrap">
                  Powered by 
                  <a href="https://www.corestacksolutions.tech" 
                     target="_blank"
                     rel="noopener noreferrer"
                     referrerPolicy="no-referrer"
                     className="ml-2 text-blue-950 italic">
                     CoreStack Solutions
                  </a>
                </div>
            </footer>
           )
        }

                