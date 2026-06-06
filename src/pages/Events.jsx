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
          <CalendarDays size={120} strokeWidth={1.5} />
        </div>

        {/* Heading */}
        <h1>No Upcoming Events Right Now</h1>

        <div className="underline"></div>

        {/* Description */}
        <p>
          Stay connected with Nestlytics
          <br />
          for future workshops, bootcamps
          <br />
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
            <Bell size={38} />

            <div>
              <h3>Don't Miss Out!</h3>

              <p>
                Be the first to know about our upcoming events,
                workshops and exciting opportunities.
                Join our community now!
              </p>
            </div>
          </div>

          <div className="divider"></div>

          <div className="social-icons">
            <a href="#">
             <FaInstagram />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

            <a href="#">
              <FaWhatsapp />
            </a>

            <a href="#">
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}