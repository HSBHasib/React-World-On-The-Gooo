import React, { use, useState } from 'react'
import Country from '../Country/Country';

const Countries = ({countriesInfo}) => {
    const countriesData = use(countriesInfo);
    const countries = countriesData.countries;

    const[visitedCountries, setVisitedCountries] = useState([]);

    const handlevisitedCountries = (country) => {
        const isExist = visitedCountries.find(elem => elem.ccn3.ccn3 === country.ccn3.ccn3);

        if(isExist) {
            const remaining = visitedCountries.filter(elem => elem.ccn3.ccn3 !== country.ccn3.ccn3);
            setVisitedCountries(remaining);
        } else {
            const newVisitedCountries = [...visitedCountries, country];
            setVisitedCountries(newVisitedCountries);
        }
    }

    return (
        <div className='space-y-4'>
            <div className='space-y-1'>
                <h1 className='px-3 font-bold text-3xl'>Total Countries: {countries.length}</h1>
                <div className='space-y-2'>
                    <h4 className='px-4 font-semibold text-xl'>Total Country Visited: {visitedCountries.length}</h4>
                    <ol className='px-10 list-decimal grid grid-cols-3 max-w-110'>
                        {
                            visitedCountries.map((country) => <li className='mb-2' 
                            key={country?.ccn3?.ccn3}
                            >{country.name.common} <img className='w-10 h-auto' src={country?.flags?.flags?.png} alt={country?.flags?.flags?.alt} /></li>)
                        }
                    </ol>
                </div>
                
            </div>

            <div className='grid 2xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 grid-cols-2'>
                {
                    countries.map(country => <Country
                        key={country.cca3.cca3}  
                        country={country} 
                        handlevisitedCountries={handlevisitedCountries}
                    />)
                }
            </div>
        </div>
  )
}

export default Countries
