import {
  CalendarDays,
  Users,
  Bell,
  Mail,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

import "./Events.css";

export default function Events({ setShowForm }) {
  return (
    <section className="events-page">
      {/* Background Effects */}
      <div className="events-bg-circle left"></div>
      <div className="events-bg-circle right"></div>

      {/* Floating Dots */}
      <div className="dots dots-left"></div>
      <div className="dots dots-right"></div>

      <div className="events-container">
        {/* Icon */}
        <div className="calendar-wrapper">
          <CalendarDays className="w-20 h-20 sm:w-28 sm:h-28 mx-auto" strokeWidth={1.5} />
        </div>

        {/* Heading */}
        <h1>No Upcoming Events Right Now</h1>

        <div className="underline"></div>

        {/* Description */}
        <p className="max-w-md mx-auto">
          Stay connected with Nestlytics for future workshops, bootcamps
          and community sessions.
        </p>

        {/* Button */}
        <button
          className="join-btn"
          onClick={() => setShowForm(true)}
        >
          <Users size={20} />
          Join Community
        </button>

        {/* Bottom Card */}
        <div className="notify-card">
          <div className="notify-left">
            <Bell className="shrink-0" size={38} />

            <div>
              <h3>Don&apos;t Miss Out!</h3>

              <p>
                Be the first to know about our upcoming events,
                workshops and exciting opportunities.
                Join our community now!
              </p>
            </div>
          </div>

          <div className="divider"></div>

          <div className="social-icons">
            <a href="#" aria-label="Instagram">
             <FaInstagram />
            </a>

            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>

            <a href="#" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>

            <a href="#" aria-label="Email">
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}