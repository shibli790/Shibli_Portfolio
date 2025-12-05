import React from 'react';
import { motion, useScroll } from 'motion/react';
import { FaDownload, FaGithub, FaLinkedin } from 'react-icons/fa';
import { div } from 'motion/react-client';
import { Link } from 'react-router';
import Profile from '../../assets/IMG.png';

const about = [
  {
    id: 1,
    title: 'My Journey in Programming',
    content:
      'My programming adventure began with a fascination for how software functions, starting with C and C++. I later expanded my skills to Java and eventually discovered my true passion in web development, particularly with JavaScript, React, and the MERN stack.',
  },

  {
    id: 2,
    title: 'What I Love to Build',
    content:
      'I find joy in creating intuitive web applications with sleek designs and engaging features. Solving problems through coding is something I thrive on, and I enjoy bringing my creative ideas to life in practical, real-world projects.',
  },

  {
    id: 3,
    title: 'My Hobbies and Passions',
    content:
      'When I’m not coding, I love diving into tech blogs and experimenting with design. These activities help me stay inspired and constantly bring new perspectives to my programming work.',
  },

  {
    id: 4,
    title: 'Looking Ahead',
    content:
      'In the future, I plan to deepen my skills in web development while exploring cutting-edge technologies like AI and blockchain. My ambition is to create solutions that not only solve problems but also offer enriching user experiences.',
  },
];


function AboutMe() {
  const scrollYProgress = useScroll().scrollYProgress;
  return (
    <>
      <section
        className="pt-20 pb-16  lg:pb-0  skills-gradient  text-white "
        data-aos="fade-up"
        data-aos-duration="2000"
      >
        <div className="px-6 lg:px-20">
          <motion.h2 className="text-3xl text-center lg:text-4xl font-bold   lg:relative  lg:w-[20%] mx-auto sm:bg-gradient-to-t sm:from-primary/30 sm:via-gray-400 sm:to-gray-200 sm:bg-clip-text sm:text-transparent mb-12">
            About Me
            <motion.span
              style={{
                width: '100%',
                height: '2px',
                transformOrigin: 'center',
                scaleX: scrollYProgress,
              }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="hidden lg:block absolute left-0 top-10 bg-linear-to-r from-primary to-secondary "
            ></motion.span>
          </motion.h2>

          {/* My Image + Description */}
          <div className="flex flex-col lg:flex-row items-center justify-center mb-20 gap-10">
            <motion.img
              src={Profile}
              alt="Shibli Ahmed"
              className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-full border-3 border-secondary shadow-lg"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center lg:items-start gap-6"
            >
              {/* About Text */}
              <p className="text-gray-400 max-w-2xl text-center lg:text-left text-lg leading-relaxed">
                Hi, I’m{' '}
                <span className="text-primary font-semibold">Shibli Ahmed</span>
                , a passionate MERN stack developer who loves bringing ideas to
                life with clean UI, smooth interactions, and modern web
                technologies. I enjoy turning complex problems into simple,
                elegant solutions.
              </p>

              {/* Social Links & CV */}
              <div className="flex flex-col sm:flex-row gap-3 items-center">
                {/* CV Download */}
                <a
                  href="https://drive.google.com/uc?export=download&id=1c-YV_EaZ-KwkVWBKvfm1fZ_2worpxmKB"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border flex text-sm text-white px-4 py-2 rounded-lg shadow-md hover:scale-105 duration-200 transition"
                >
                  <FaDownload className="mr-2 text-sm" />
                  Resume
                </a>
                <Link
                  to="/contact"
                  className="btn btn-outline bg-transparent border  text-sm text-white px-4 py-2 rounded-lg shadow-md hover:scale-105 duration-200 transition"
                >
                  Lets Connect
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="relative">
            <div className="absolute lg:left-1/2 left-0 transform -tracking-x-1/2 lg:-translate-x-0 w-1 h-full bg-gradient-to-r from-primary to-secondary "></div>

            {about.map(item => (
              <div
                key={item.id}
                className={`flex flex-col lg:flex-row items-center pr-3 lg:pr-0 mb-12 ${
                  item.id % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start'
                } `}
              >
                <div className="absolute lg:left-1/2 left-0 transform -translate-x-1/2 bg-gray-400 border-2 border-primary w-5 h-5  rounded-full flex justify-center items-center shadow-2xl shadow-secondary z-10"></div>

                <div
                  className={`w-full lg:max-w-lg px-8 py-12 lg:py-16  border border-secondary  rounded-bl-4xl  rounded-tr-4xl shadow-md shadow-primary bg-gray-900  backdrop:blur-lg ${
                    item.id % 2 === 0
                      ? 'lg:ml-0, lg:text-left'
                      : 'lg:mr-0,lg:text-right'
                  } lg:ml-38 lg:mr-37 ml-8 transform transition-transform duration-300 hover:scale-105`}
                >
                  <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          className="hidden lg:block"
        >
          

          <path
            fill="url(#wave)"
            d="M0,96L48,112C96,128,192,160,288,181.3C384,203,480,213,576,208C672,203,768,181,864,165.3C960,149,1056,139,1152,138.7C1248,139,1344,149,1392,154.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </section>
    </>
  );
}

export default AboutMe;
