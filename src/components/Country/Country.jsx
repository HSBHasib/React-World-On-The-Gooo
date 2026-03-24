import React, { useState } from 'react'

const Country = ({country, handlevisitedCountries}) => {
    const [visited, setVisited] = useState(false)

    const countryVisited = (dets) => {        
        setVisited(!visited);
        handlevisitedCountries(country);
    }

    return (
        <div className={`border-2 border-blue-400 mx-auto md:w-74 w-45 h-auto my-2 p-2 rounded-lg 
                        ${visited ? 'bg-emerald-100' : 'bg-white'}`}>
            <div className='md:flex md:justify-between'>
                <div className='space-y-0.5'>
                    <div className='space-y-0.5'>
                        <img className='h-auto md:w-[70px] w-12' 
                            src={country?.flags?.flags?.png} 
                            alt={country?.flags?.flags?.alt} 
                        />
                        <h1 className='md:text-sm text-xs font-bold'>Name: {country?.name?.common}</h1>
                    </div>
                    <p className='text-xs font-semibold'>Continents: {country?.continents?.continents}</p>
                    <p className='text-xs font-semibold'>Population: {country?.population?.population}</p>
                    <button onClick={(dets) => countryVisited(dets)} className='mt-3 bg-indigo-600 hover:bg-indigo-700 cursor-pointer text-white text-[11px] font-bold py-1.5 px-3 rounded-lg transition-all w-fit shadow-sm active:scale-95'>
                       {visited ? 'Visited' :  'Not Visited'}
                    </button>
                </div>
                <div className='max-[500px]:mt-3 border-1 border-amber-400 md:w-30 rounded-md h-fit px-2 py-1 shadow-sm '>
                    <p className='text-[10px] font-semibold'>Region: {country?.region?.region}</  p>
                    <p className='text-[10px] font-semibold'>Capital: {country?.capital?.capital}</p>
                    <p className='text-[10px] font-semibold'>Area: {country?.area?.area}km²</p>
                    <p className='text-[10px] font-semibold'>{country?.area?.area > 30000 ? 'Big Country' : 'Small Country'}</p>
                </div>
            </div>
        </div>
  )
}

export default Country
