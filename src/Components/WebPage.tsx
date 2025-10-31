
function WebPage() {
  return (
    <>
        
    <div className="bg-linear-to-r/decreasing from-indigo-500 to-teal-400">
        <nav className="realtive flex ">
        <div className="w-230 flex-none ...">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Tailwind_CSS_logo_with_dark_text.svg/1024px-Tailwind_CSS_logo_with_dark_text.svg.png" alt="" className="h-7 pl-10 w-auto mt-8 ..." />
        </div>
        <div className="w-32 flex-initial ...">
            <ul className="flex space-x-30 mt-8">
                <li className="text-lg dark:text-sky-400 hover:font-bold">Home</li>
                <li className="text-lg  dark:text-sky-400 hover:font-bold">About </li>
                <li className="text-lg dark:text-sky-400 hover:font-bold">Contact</li>
            </ul>
        </div>
    </nav>
    

    <div className="relative">
        <h1 className="text-6xl pt-15 w-300 pl-90 font-bold text-white">Build Beautiful UI using Tailwind CSS</h1>
        <button className="bg-white mt-15 ml-140 h-10 text-xl mb-20 w-50 text-blue-800 rounded-3xl transition delay-150 duration-300 ease-in-out hover:-translate-y-1">Get Started</button>
    </div>

    
    </div>


    <div className="relative z-20 flex justify-center -mt-10 space-x-6 px-6 ">
        <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg w-64 hover:-translate-y-1 hover:shadow-2xl transition">
          <h3 className="text-xl font-semibold mb-2">Card 01</h3>
          <p className="text-gray-600">This is a sample description for the first card.</p>
        </div>

        <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg w-64 hover:-translate-y-1 hover:shadow-2xl transition">
          <h3 className="text-xl font-semibold mb-2">Card 02</h3>
          <p className="text-gray-600">This is a sample description for the second card.</p>
        </div>
    
        <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg w-64 hover:-translate-y-1 hover:shadow-2xl transition">
          <h3 className="text-xl font-semibold mb-2">Card 03</h3>
          <p className="text-gray-600">This is a sample description for the third card.</p>
        </div>

        </div>

    <div className="absolute z-0 flex justify-center -mt-22 space-x-6 px-10 bg-[url(sea5.jpg)] w-340 h-80">
        <div className="bg-white/30 backdrop-blur-md ...">
        </div>
       
    </div>
    
    </>
  )}

export default WebPage