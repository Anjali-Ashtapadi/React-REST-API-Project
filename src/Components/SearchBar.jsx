import React from 'react'
import '../assets/SearchBar.css'
function SearchBar({setSearchTerm}){
  return (
    <div className='search-bar'>
      <input type="text"  placeholder='search for a country' onChange={(e)=>setSearchTerm(e.target.value)}/>
      
    </div>
  )
}

export default SearchBar
