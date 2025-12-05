import { Link, Links } from 'react-router';
import SCMS from '../../../public/images/Home-Gamehub.png';
import GreenNest from '../../../public/images/Local-Food-Lovers.png';
import Food from '../../../public/images/Shibli-ph.png';
import { scale, useScroll } from 'motion/react';
import { motion } from 'motion/react';

const projects = [
  {
    id: 1,
    name: 'Gamehub-',
    image: SCMS,
    stack: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Mongodb',
      'Firebase Auth',
      'JWT Auth',
      'React Router',
    ],
    description:
      ' GameHub is a responsive and interactive game portal built to showcase popular mobile games such as PUBG Mobile, Free Fire, and Call of Duty Mobile. The platform features secure authentication, beautiful animations, and a developer page, all wrapped in a modern UI designed for gamers and developers alike.',
    liveLink: 'https://assignment-9-gamehub.netlify.app/',
    githubLink: 'https://github.com/shibli790/Game-Hub',
  },
  {
    id: 2,
    name: 'FoodReviews',
    image: GreenNest,
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Mongodb', 'Firebase Auth'],
    description:
      'FoodReviews is an interactive platform where users can explore, review, and rate their favorite foods from various restaurants. Users can share their experiences, read others reviews and manage their own review profiles.\n\nThe platform includes dynamic reviews, a favorite system, authentication with Firebase, and a smooth user interface designed for responsiveness across all devices.',
    liveLink: 'https://local-food-lovers-networks.netlify.app/',
    githubLink: 'https://github.com/shibli790/local-food-lovers-client',
  },
  {
    id: 3,
    name: 'Hero Store',
    image: Food,
    stack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'daisyUI',
      'Node.js',
      'Mongodb',
      'Firebase Auth',
    ],
    description:
      'Hero Store — A modern and responsive React + Vite project built with Tailwind CSS and daisyUI for an attractive UI. The app includes complete sections such as Navbar, Banner, Trending Apps, and Footer. It uses React Router for page navigation, Recharts for data visualization, and incorporates Local Storage and JSON/API data loading, making it a fully functional product showcase platform.',
    liveLink: 'https://shibli-herostore-a08.netlify.app/',
    githubLink: 'https://github.com/shibli790/Shibli-a8',
  },
];

export default function Projects() {
  const scrollYProgress = useScroll().scrollYProgress;
  return (
    <section
      className="py-16 pb-20 text-white"
      id="projects"
      data-aos="fade-up"
      data-aos-duration="2000"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <motion.h2 className="text-3xl text-center md:text-4xl font-bold   lg:relative  lg:w-[20%] mx-auto md:bg-gradient-to-t md:from-primary/30 md:via-gray-400 md:to-gray-200 md:bg-clip-text md:text-transparent mb-3">
          My Projects
          <motion.span
            style={{
              width: '100%',
              height: '2px',
              transformOrigin: 'center',
              scaleX: scrollYProgress,
            }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="hidden lg:block absolute left-0 top-11 bg-linear-to-r from-primary to-secondary "
          ></motion.span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-5">
          {projects.map(project => (
            <div
              key={project.id}
              className="border border-gray-400  rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300 "
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-48 object-cover "
              />
              <div className="p-4 pb-10   ">
                <h3 className="text-xl font-semibold my-2  text-gray-300">
                  {project.name}
                </h3>
                <p className="text-gray-500 mb-5 text-sm ">
                  {project.description}
                </p>
                <Link
                  to={`/projects/${project.id}`}
                  className="w-full  bg-gradient-to-b from-primary/80 to-primary/30 hover:bg-gradient-to-l hover:from-primary/30 hover:to-transparent hover:border hover:border-primary text-sm text-white font-medium py-3 px-4 rounded-lg transition-all duration-300"
                >
                  See Details
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="card-wrapper h-[60px] w-[150px] mt-10">
          <Link
            to="/projects"
            className="card-content  text-gray-300 flex justify-center items-center   font-semibold  "
          >
            View More
          </Link>
        </div>
      </div>
    </section>
  );
}
