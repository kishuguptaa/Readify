import React from 'react';
import { Link } from 'react-router-dom';
import "./About.css";
import aboutImg from "../../images/about-img.jpg";

const About = () => {
  return (
    <section className='about'>
      <div className='container'>
        <div className='section-title'>
          <h2>About</h2>
        </div>

        <div className='about-content grid'>
          <div className='about-img'>
            <img src={aboutImg} alt="About BookHub" />
          </div>
          <div className='about-text'>
            <h2 className='about-title fs-26 ls-1'>About BookHub</h2>
            <p className='fs-17'>
              BookHub is your ultimate online platform to explore and discover books of all genres. Whether you are searching for the latest bestsellers, classic literature, or hidden gems, BookHub makes finding your next favorite read easy and enjoyable.
            </p>
            <p className='fs-17'>
              With a powerful search engine, curated recommendations, and detailed book information, BookHub connects readers with books that inspire, educate, and entertain. Join our community and dive into the world of books today!
            </p>
            <Link to="/books" className="btn btn-primary mt-3">Search Books</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
