import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-transparent text-gray-300 text-sm py-4 ">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
        <div>
          <Link
            to="/"
            className="sm:text-xl font-bold accent-gradient outline-0"
          >
            <span>&lt;</span>Shibli
            <span> / </span>Ahmed
            <span>&gt;</span>
          </Link>
        </div>

        <div className="flex gap-4">
          <a
            href="https://github.com/shibli790"
            target="_blank"
            className="hover:text-white transition"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/mdshibliahmed/"
            target="_blank"
            className="hover:text-white transition"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="mailto:shibliahmed444@gmail.com"
            className="hover:text-white transition"
          >
            <FaEnvelope size={20} />
          </a>
        </div>
      </div>
      <div className=" px-4 mt-4 text-center border-t border-gray-700 pt-4">
        <p className="text-gray-500">
          © {new Date().getFullYear()} Shibli Ahmed. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
