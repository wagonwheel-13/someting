import React from "react";
import { Typewriter } from "react-simple-typewriter";


export const Home = () => {
  return (
    <div className="w-full h-[90vh] flex-row px-3 py-3  border-2 items-center justify-between bg-gray-400 relative flex">
      {/* left */}
      <div className="px-10 h-full border-2 w-[50%] pt-20 pb-20">
        <h1> Hi i am <span  className="text-4xl font-bold bg-linear-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Anup Khatiwada</span></h1>

        <h1>
          <Typewriter
          
            words={['Frontend Developer', 'Clash Royale King', 'React Developer' ]}
            loop
            cursor
            cursorStyle='|'
            typespeed={60}
            deleteSpeed={50}
            delaySpeed={1000}
          
          />
           
        </h1>

        <p className="py-5">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque natus soluta odit autem 
          itaque, architecto eaque tempora asperiores quia voluptatem perferendis consequuntur harum quo 
          consectetur fugit, cum obcaecati dolores est!
        </p>

        <button className="shadow-2xl bg-sky-500 px-4 py-2 rounded-md text-white mx-3">Hire Me</button>

      </div>
      {/* Right */}
      <div>
        <img src="https://tse1.mm.bing.net/th/id/OIP.5ydCGeBNDvJlT7jW5uQO4wHaHS?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Im the king" />
      </div>
    </div>

    
  );
};