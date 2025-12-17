import React,{useState,useEffect} from 'react'
import CountryList from './CountryList';
import SearchBar from './SearchBar';
const API_URL =  "https://restcountries.com/v3.1/all?fields=name,capital,region,flags,population";
function CountryAPI(){
  const [countries, setCountries] =  useState([]);
  const[searchTerm,setSearchTerm] = useState('');
  useEffect(()=>{
    fetchCountries();
  },[]);
  const fetchCountries = async() => {
    try{
      const response = await fetch(API_URL);
      const data = await response.json();
      if (data) setCountries(data);
      

    }catch(error){
      console.log(error);
    }
  }

  const filterCountries = countries.filter(country => country.name.common.toLowerCase().includes(searchTerm.toLocaleLowerCase()));
  console.log(filterCountries)
  return(
    <div className="app">
      <SearchBar setSearchTerm={setSearchTerm}/>
      <CountryList countries={filterCountries}/>

    </div>
  )

}
export default CountryAPI