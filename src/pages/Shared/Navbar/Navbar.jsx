import React, { useState } from 'react'
import Logo from '../../../components/Logo/Logo'
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [serviceOpen, setServiceOpen] = useState(false)

  const navLinks = (
    <>
      <li><a className="hover:text-primary">Home</a></li>

      <li className="relative">
        <button
          onClick={() => setServiceOpen(!serviceOpen)}
          className="flex items-center gap-1 hover:text-primary"
        >
          Services <FaChevronDown className="text-xs" />
        </button>

        {serviceOpen && (
          <ul className="absolute top-8 left-0 bg-base-100 shadow-lg rounded-xl p-2 w-44 z-50">
            <li><a className="hover:text-primary">Same Day Delivery</a></li>
            <li><a className="hover:text-primary">Express Courier</a></li>
            <li><a className="hover:text-primary">Parcel Tracking</a></li>
          </ul>
        )}
      </li>

      <li><a className="hover:text-primary">Pricing</a></li>
      <li><a className="hover:text-primary">Contact</a></li>
    </>
  )

  return (
    <>
      {/* NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50 backdrop-blur bg-base-100/80 border-b border-base-300">

        <div className="navbar px-4 max-w-7xl mx-auto">

          {/* LEFT */}
          <div className="navbar-start">

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setOpen(true)}
              className="btn btn-ghost lg:hidden text-lg"
            >
              <FaBars />
            </button>

            <Logo />
          </div>

          {/* CENTER (DESKTOP) */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal gap-4 font-medium">
              {navLinks}
            </ul>
          </div>

          {/* RIGHT */}
          <div className="navbar-end">
            <button className="btn btn-primary rounded-xl px-5">
              Get Started
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DRAWER */}
      <div
        className={`fixed inset-0 z-50 transition ${
          open ? 'visible' : 'invisible'
        }`}
      >

        {/* OVERLAY */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* SIDEBAR */}
        <div
          className={`absolute top-0 left-0 h-full w-72 bg-base-100 shadow-xl transform transition-transform duration-300 ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >

          {/* HEADER */}
          <div className="flex items-center justify-between p-4 border-b">
            <Logo />
            <button onClick={() => setOpen(false)}>
              <FaTimes />
            </button>
          </div>

          {/* LINKS */}
          <ul className="menu p-4 space-y-2 text-base font-medium">
            <li><a>Home</a></li>

            <li>
              <details>
                <summary>Services</summary>
                <ul>
                  <li><a>Same Day Delivery</a></li>
                  <li><a>Express Courier</a></li>
                  <li><a>Parcel Tracking</a></li>
                </ul>
              </details>
            </li>

            <li><a>Pricing</a></li>
            <li><a>Contact</a></li>
          </ul>

          {/* CTA */}
          <div className="p-4 mt-auto">
            <button className="btn btn-primary w-full rounded-xl">
              Get Started
            </button>
          </div>

        </div>
      </div>

      {/* SPACING FIX (since navbar is fixed) */}
      <div className="h-16"></div>
    </>
  )
}

export default Navbar