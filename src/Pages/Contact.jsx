


import React from "react";

export const Contact = () => {
  return (
    <div className="border border-red-500 h-screen flex items-center justify-center bg-blue-500">
      {/* Inner container */}
      <div className="border border-gray-300 bg-gray-300 w-11/12 h-5/6 flex p-5 rounded-3xl gap-5">
        
        {/* Left side (Blue) */}
        <div className="border border-blue-300 w-1/2 rounded-3xl bg-blue-300 flex justify-center">
          <div className="flex flex-col m-auto text-center"> 
            <h1 className="text-3xl font-bold text-blue-900">Hello, How are you?</h1> 
            <p className="text-blue-800 mt-2">We'd love to hear from you.</p>
          </div>
        </div>

        {/* Right side (White - Now with Form) */}
        <div className="border border-white bg-white w-1/2 rounded-3xl flex flex-col items-center justify-center p-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Me</h2>
          
          <form className="border border-red-500 h-[80%] w-[90%] pl-5 pr-5" action="https://formsubmit.co/howisyou88@email.com" method="POST" >
            <div className="">
                <label htmlFor="">Name</label>
                <input className="w-full block border p-1 mb-3" name="name" type="text" placeholder="Sponge Bob Squarepants" />
            </div>
            <div className="">
                <label htmlFor="">Email</label>
                <input className="w-full block border p-1 mb-3" name="email" type="email" placeholder="Something@gmail.com" />
            </div>
            <div className="">
                <label htmlFor="">Message</label>
                <input className="w-full block border p-1 mb-3" name="Message" type="text"  placeholder="Kraby Patty" />
            </div>

            <button className=" pl-3 pr-3 pt-2 pb-2 rounded-4xl m-auto flex bg-blue-300 font-bold">  Submit  </button>

          </form>
        </div>

      </div>
    </div>
  );
};

// export const Contact = () => {
//   return (
//     <div className="border border-red-500 h-full flex items-center justify-center bg-blue-500">
//       {/* Inner container */}
//       <div className="border border-gray-300 bg-gray-300 w-11/12 h-5/6 flex p-5 rounded-3xl gap-5">
//         {/* Left side */}
//         <div className="border border-blue-300 w-1/2 rounded-3xl bg-blue-300 flex justify-center">
//           <div className="flex flex-col m-auto"> 
//             <h1>Hello, How are you?</h1> 
//             <h1>how are you</h1>
//           </div>
//         </div>

//         {/* Right side */}
//         <div className="border border-white bg-white w-1/2 rounded-3xl justify-center flex">
//           <h1 className="flex m-auto">yo</h1>
//         </div>
//       </div>
//     </div>
//   );
// };