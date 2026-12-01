import { use, useState } from 'react';
import type { CountryType } from '../../type';
import Country from '../Country/Country';
import './Countries.css'

export interface CountriesProps {
  countriesPromise: Promise<CountryType[]>;
}

export default function Countries({ countriesPromise }: CountriesProps) {

    const [visitedCountries, setVistedCountries] =useState<CountryType[]>([]);

const [visitedFlags, setVisitedFlags] = useState<string[]>([])

  const countries = use(countriesPromise);

const handleVisitedCountry =(country: CountryType):void=>{

const exists = visitedCountries.find (c=> c.ccn3.ccn3 ===country.ccn3.ccn3);
  
if(exists){
    const remainingcountries = visitedCountries.filter(c=> c.ccn3.ccn3 !==country.ccn3.ccn3);
    setVistedCountries(remainingcountries)
}
else{
      const newVisitedCountries = [...visitedCountries,country];
  setVistedCountries(newVisitedCountries);
}

 
}

const handleVisitedFlag =(flag: string):void =>{
      console.log('flag visited', flag);

if(visitedFlags.includes(flag)){
    const  remainingFlags= visitedFlags.filter(f => f !==flag);
    
    setVisitedFlags(remainingFlags)
    }
    

else{
     const newVisitedFlags =[...visitedFlags, flag];
      setVisitedFlags(newVisitedFlags);
}


 
}

//console.log(countries)
  
return(
    <div>
        <h2>Countries:</h2>
        <h3>Visited Countries:{visitedCountries.length}</h3>
        <h3>Visited Flags: {visitedFlags.length}</h3>
        <div>
          <ul>
            {visitedCountries.map(Country => <li>{Country.name.common}</li>)}
          </ul>
        </div>
        <div className='visited-flags'>
            {
                visitedFlags.map(flag => <img src= {flag}alt="" />)
            }
        </div>
        
        <div className='countries'>
                {
                countries.map(country=> <Country
                     key={country.ccn3.ccn3} 
                     country={country}
                     handleVisitedCountry={handleVisitedCountry}
                     handleVisitedFlag={handleVisitedFlag}
                     ></Country>)
            }
        </div>
        
    </div>
)



  
}