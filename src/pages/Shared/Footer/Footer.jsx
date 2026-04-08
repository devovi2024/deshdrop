import React from 'react'
import Logo from '../../../components/Logo/Logo'
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt
} from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content mt-10">

      {/* TOP SECTION */}
      <div className="footer sm:footer-horizontal px-10 py-10 gap-8">

        {/* BRAND */}
        <aside className="max-w-xs space-y-3">
          <Logo />
          <p className="text-sm opacity-80">
            DeshDrop is a reliable courier and delivery platform providing fast,
            secure, and nationwide parcel services across Bangladesh.
          </p>

          <div className="space-y-1 text-sm">
            <p className="flex items-center gap-2">
              <FaMapMarkerAlt /> Dhaka, Bangladesh
            </p>
            <p className="flex items-center gap-2">
              <FaPhoneAlt /> +880 1234-567890
            </p>
            <p className="flex items-center gap-2">
              <FaEnvelope /> support@deshdrop.com
            </p>
          </div>
        </aside>

        {/* SERVICES */}
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Same Day Delivery</a>
          <a className="link link-hover">Next Day Delivery</a>
          <a className="link link-hover">Parcel Tracking</a>
          <a className="link link-hover">Business Solutions</a>
        </nav>

        {/* COMPANY */}
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About Us</a>
          <a className="link link-hover">Careers</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Partners</a>
        </nav>

        {/* LEGAL */}
        <nav>
          <h6 className="footer-title">Legal</h6>
          <a className="link link-hover">Terms & Conditions</a>
          <a className="link link-hover">Privacy Policy</a>
          <a className="link link-hover">Refund Policy</a>
        </nav>

      </div>

      {/* BOTTOM SECTION */}
      <div className="border-t border-base-300 px-10 py-4 flex flex-col md:flex-row items-center justify-between gap-4">

        <p className="text-sm">
          © {new Date().getFullYear()} DeshDrop. All rights reserved.
        </p>

        {/* SOCIAL */}
        <div className="flex gap-4 text-lg">
          <a className="hover:text-primary"><FaFacebookF /></a>
          <a className="hover:text-primary"><FaTwitter /></a>
          <a className="hover:text-primary"><FaLinkedinIn /></a>
        </div>

      </div>

    </footer>
  )
}

export default Footer