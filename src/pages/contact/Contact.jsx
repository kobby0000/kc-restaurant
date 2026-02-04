import React from 'react';
import "./Contact.css";
import Map from "../../components/map/Map";
import { FaPhoneAlt } from "react-icons/fa";
import { RxLapTimer } from "react-icons/rx";
import { BiSolidMapPin } from "react-icons/bi";


const Contact = () => {
  return (
    <>
    <div id="contact_showcase">
    <div className="contact_showcase_wrapper container">
      <h1>Let's Dine</h1>
    </div>
    </div>
    <section id="contact">
      <div className="contact_wrapper container">
        <div className="left">
                  <div className="opening_wrapper ">
                    <div className="time">
                      <p className="heading"><FaPhoneAlt className='icon' /> Call us</p>
                      <div className="main">
                        <p>Takeout Orders</p>
                        <p>+1 907-451-9000</p>
                      </div>
                    </div>
                    <div className="days">
                      <p className="heading"> <RxLapTimer className='icon' /> Operating Hours</p>
                      <div className="main">
                        <p>Wednessday - Sunday</p>
                        <p>11 AM - 10 PM</p>
                      </div>
                    </div>
                    <div className="location">
                      <p className="heading"><BiSolidMapPin className='icon' /> Address</p>
                      <p className='address'>1707 S Cushman Street, Fairbanks, AK, United States, 99701</p>
                    </div>
                  </div>
        </div>
        <div className="right">
          <Map />
        </div>
      </div>
    </section>
    </>
  )
}

export default Contact