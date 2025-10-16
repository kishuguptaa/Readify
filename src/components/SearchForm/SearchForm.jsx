import React, { useRef, useEffect } from 'react';
import { FaSearch } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { useGlobalContext } from '../../context.';
import "./SearchForm.css";

const SearchForm = () => {
  const { setSearchTerm, setResultTitle } = useGlobalContext();
  const searchText = useRef('');
  const navigate = useNavigate();

  // Focus the input on component mount
  useEffect(() => {
    searchText.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const tempSearchTerm = searchText.current.value.trim();
    
    if ((tempSearchTerm.replace(/[^\w\s]/gi, "")).length === 0) {
      setSearchTerm("the lost world");
      setResultTitle("Please Enter Something ...");
    } else {
      setSearchTerm(tempSearchTerm);
      setResultTitle(`Search Results for "${tempSearchTerm}"`);
    }

    navigate("/book");
  };

  return (
    <div className='search-form'>
      <div className='container'>
        <form className='search-form-content' onSubmit={handleSubmit}>
          <div className='search-form-elem flex flex-sb bg-white'>
            <input
              type="text"
              className='form-control'
              placeholder='The Lost World ...'
              ref={searchText}
            />
            <button type="submit" className='flex flex-c'>
              <FaSearch className='text-purple' size={32} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchForm;
