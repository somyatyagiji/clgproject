import logo from "../../assets/logo.png";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaDiscord,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-32 bg-slate-950 border-t border-blue-500/20 relative overflow-hidden">

      <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full"></div>

      <div className="container-custom px-6 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>

            <h2 className="text-3xl font-bold gradient-text">
              <img
                src={logo}
                alt="Nestlytics Logo"
                className="h-12 w-auto"
              />
            </h2>

            <p className="text-slate-400 mt-4 leading-relaxed">
              Learn, Build, Connect and Grow with a
              community designed for ambitious students.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-white font-semibold mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-slate-400">

              <a href="#">Home</a>
              <a href="#">Domains</a>
              <a href="#">Team</a>
              <a href="#">Events</a>

            </div>

          </div>

          {/* Socials */}
          <div>

            <h3 className="text-white text-xl font-bold mb-3">
              Join Our Community
            </h3>

            <p className="text-slate-400 text-sm mb-4">
              Connect and stay updated with Nestlytics.
            </p>

            <div className="flex gap-5 mt-4">

              <a
                href="#"
                className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xl hover:scale-110 transition-all duration-300"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-600 flex items-center justify-center text-white text-xl hover:scale-110 transition-all duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-xl bg-pink-600 flex items-center justify-center text-white text-xl hover:scale-110 transition-all duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-xl hover:scale-110 transition-all duration-300"
              >
                <FaDiscord />
              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-slate-800 mt-12 pt-8 text-center">

          <p className="text-slate-500">
            © 2026 Nestlytics. All rights reserved.
          </p>

          <p className="text-slate-600 mt-2">
            Built with ❤️ by the Nestlytics Team
          </p>

        </div>

      </div>

    </footer>
  );
}