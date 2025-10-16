import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from "../Navbar/Navbar";
import SearchForm from "../SearchForm/SearchForm";
import "./Header.css";

const Header = () => {
  return (
    <div className='holder'>
      <header className='header'>
        <Navbar />
        <div className='header-content flex flex-c text-center text-white'>
          <h2 className='header-title text-capitalize'>Find your book of choice.</h2>
          <p className='header-text fs-18 fw-3'>
            Welcome to Readify, your destination to discover books of all genres. Search by title, author, or ISBN, explore trending books and categories, and get personalized recommendations. Start your reading journey today!
          </p>
          <SearchForm />
          <Link to="/books" className="btn btn-primary mt-3">Browse Books</Link>
        </div>
      </header>
    </div>
  )
}

export default Header;
