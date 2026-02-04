import React from 'react';
import "./Home.css";
import { Link } from 'react-router-dom';
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';
import { motion } from 'framer-motion';
import { FaFacebookSquare, FaFileExport } from "react-icons/fa";
import { IoArrowDownCircleSharp } from "react-icons/io5";
import Map from '../../components/map/Map';


const Home = () => {
  return (
    <>
      <section id="home_showcase">
        <div className='home_showcase_wrapper container'>
          <div className="left">
            <span>Asian Fusion Restaurant</span>
            <h1>Unique taste and lasting family experience </h1>
            <p>We are known for our Korean-focused with Japanese & Vietnamese influences, featuring dishes like Bulgogi (marinated beef) bowls..</p>
          </div>
          <div className="right">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <img src="/public/steak.jpg" alt="steak" />
            </motion.div>
          </div>
        </div>
      </section>

      <section id="home_story">
        <div className="home_story_wrapper container">
          <div className="text">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2>KC's Kitchen</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <p>We are known for our Korean-focused with Japanese & Vietnamese influences, featuring dishes like Bulgogi (marinated beef) bowls..</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <p>Our mission is to provide delicious, authentic Asian fusion cuisine in a warm and welcoming environment where families can create lasting memories together.</p></motion.div>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
              style={{ marginTop: '1.5rem' }}
            >
              <Link to='/about-us'>Learn More</Link>
            </motion.div>
          </div>
          <div className="image">
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <img src="/public/res1.jpg" alt="restaurant" />
            </motion.div>
          </div>
        </div>
      </section>

      <section id="home_menu">
        <div className="home_menu_wrapper">
          <div className="top container">
            <div className="left">
              <h3>Menu</h3>
              <h2>Food & Drinks</h2>
            </div>
            <div className="right">
              <p>Discover a carefully curated selection of delicious meals and refreshing drinks, crafted with quality ingredients to satisfy every craving and bring people together.</p>
            </div>
          </div>
          <div className="bottom container">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="card">
                <img src="/public/food35.jpg" alt="menu item" />
                <span className="price">$17.00</span>
                <div className="text">
                  <h3>APPETIZERS</h3>
                  <p>Vegitable & Pork Dumpling pan fries w/dipping sauce (6pcs).</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true, amount: 0.3 }}
            >

              <div className="card">
                <img src="/public/food36.jpg" alt="menu item" />
                <span className="price">$20.00</span>
                <div className="text">
                  <h3>SEA FOOD</h3>
                  <p>Bear battered Alaskan Cod fried to a golden brown.
                    Served with Tartar Sause. Cocktail Sauce on request.
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="card">
                <img src="/public/food4.jpg" alt="menu item" />
                <span className="price">$22.00</span>
                <div className="text">
                  <h3>ASIAN CUISINE</h3>
                  <p>phở (pho) is traditionally served with rice noodles very delicious Vietnamese comfort food.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="card">
                <img src="/public/food37.jpg" alt="menu item" />
                <span className="price">$9.00</span>
                <div className="text">
                  <h3>KIDS MENU</h3>
                  <p>Little bites for little appetites.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="card">
                <img src="/public/food38.jpg" alt="menu item" />
                <span className="price">$5.00</span>
                <div className="text">
                  <h3>BEVERAGES</h3>
                  <p>Coke,Diet Coke, Spirit, Barq's Root Beer, Dr. Pepper & Fanta Orange.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="card">
                <img src="/public/food32.jpg" alt="menu item" />
                <span className="price">$23.00</span>
                <div className="text">
                  <h3>AMERICAN ITEMS</h3>
                  <p>Big portion of beef, or chicken with a helping of our country gravy. Comes with your choice of rice or French fries.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="card">
                <img src="/public/food3.jpg" alt="menu item" />
                <span className="price">$4.00 - $6.00</span>
                <div className="text">
                  <h3>EXTRAS AND SIDE ORDERS</h3>
                  <p>Rice, Strios of Bacon, Etra Egg, Meat.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="card">
                <img src="/public/image10.jpg" alt="menu item" />
                <span className="price">$12.00</span>
                <div className="text">
                  <h3>ALLERGY NOTICE</h3>
                  <p>Please be advised thaat the food prepared here may contain or have come in contact with: Milk, Eggs, Wheat, Soy, Peanuts, Fish & Sesame.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="card">
                <img src="/public/menu1.jpg" alt="menu item" />
                <div className="access_links">
                  <a href="" target="_blank" rel="noopener noreferrer">View Our Menu <span><FaFileExport />
                  </span></a>
                  <a href="http://" target="_blank" rel="noopener noreferrer">Download Menu <span><IoArrowDownCircleSharp /></span></a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
      <section id="home_chef">
        <div className="home_chef_wrapper container">

          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ amount: 0.3 }}
          >
            <div className="left">
              <img src="/chef.jpg" alt="" />
            </div>
          </motion.div>
          <div className="right">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ amount: 0.3 }}
            >
              <span>Healthy Meal Happy Life</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ amount: 0.3 }}
            >
              <h2>Meet our Chef</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ amount: 0.3 }}
            >
              <p>Our chef brings years of culinary experience and a deep passion for authentic flavors. Trained in traditional techniques and inspired by modern creativity, every dish is prepared with care, quality ingredients, and attention to detail, delivering comforting classics and bold tastes that reflect our commitment to memorable dining for all guests.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="home_social">
        <div className="home_social_wrapper container">
          <h2>Social Media</h2>
          <div className="bottom">
            <a href='https://web.facebook.com/profile.php?id=100076002730074' target='_blank' className="card">
              <img src="/food18.jpg
            " alt="" />
              <span className="icon">
                <FaFacebookSquare className='icon_main' />
              </span>
            </a>
            <a href='https://web.facebook.com/profile.php?id=100076002730074' target='_blank' className="card">
              <img src="/food19.jpg
            " alt="" />
              <span className="icon">
                <FaFacebookSquare className='icon_main' />
              </span>
            </a>
            <a href='https://web.facebook.com/profile.php?id=100076002730074' target='_blank' className="card">
              <img src="/food1.jpg
            " alt="" />
              <span className="icon">
                <FaFacebookSquare className='icon_main' />
              </span>
            </a>
            <a href='https://web.facebook.com/profile.php?id=100076002730074' target='_blank' className="card">
              <img src="/food22.jpg
            " alt="" />
              <span className="icon">
                <FaFacebookSquare className='icon_main' />
              </span>
            </a>
          </div>
        </div>
      </section>
      <Map />

      <ScrollToTop />
    </>
  )
}

export default Home