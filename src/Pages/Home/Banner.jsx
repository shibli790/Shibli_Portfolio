import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Profile from '../../assets/IMG.png';
import { motion } from 'framer-motion';
import { FaDownload } from 'react-icons/fa';

function Banner() {
  return (
    <div className="py-24  ">
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center px-20 ">
        {/* left side */}
        <div className="lg:w-1/2 text-center lg:text-left text-white mt-8 flex flex-col justify-center  items-center lg:items-start">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-2 leading-tight">
            Hi, I am
          </h2>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight bg-gradient-to-b from-primary/30 via-gray-400 to-gray-200 bg-clip-text text-transparent">
            Shibli Ahmed
          </h2>
          {/*  */}
          <h3 className="text-xl sm:text-2xl md:text-3xl text-white font-semibold mb-4leading-tight w-full inline-block  h-20 sm:h-10">
            <span>I am a </span>
            <span className="   text-[#276F7A] ">
              <ReactTypingEffect
                text={['MERN Stack Developer', 'Frontend Developer']}
                speed={100}
                eraseSpeed={50}
                typingDelay={500}
                eraseDelay={2000}
                cursorRenderer={cursor => (
                  <span className="text-[#1D5861]">{cursor}</span>
                )}
              />
            </span>
          </h3>

          <p className="sm:text-lg accent-gradient text-gray-400 leading-relaxed mb-10 mt-8">
            I'am a passionate MERN Stack Developer with a strong focus on
            building interactive, user-friendly web applications. With expertise
            in React.js and modern UI frameworks, I create responsive,
            performance-optimized solutions that prioritize both functionality
            and user experience. I am dedicated to delivering high-quality,
            scalable applications that meet the needs of users while staying
            up-to-date with the latest technologies.
          </p>

          <div className="card-wrapper h-[60px] w-[150px] mt-10">
            <a
              href="https://drive.google.com/uc?export=download&id=1pnc8NHvfUbyZAAmMJcvuetkqciK4U_eG"
              target="_blank"
              rel="noopener noreferrer"
              className="card-content text-gray-300 flex justify-center items-center font-bold"
            >
              <FaDownload className="mr-2 text-sm" /> Resume
            </a>
          </div>
        </div>

        {/* right side */}
        <div className="md:w-1/2  flex justify-center md:justify-end items-center">
          <img
            src={Profile}
            alt="Shibli Ahmed"
            className=" w-xl  object-cover rounded-full drop-shadow-[0_10px_20px_rgba(39,111,122,0.5)] flex justify-center"
          />
        </div>
      </div>
    </div>
  );
}

export default Banner;
