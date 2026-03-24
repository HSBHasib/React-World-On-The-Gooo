import React, { Suspense } from 'react'
import Countries from './components/Countries/Countries';

const countries = async() => {
  const res = await fetch('https://openapi.programming-hero.com/api/all');
  const data = await res.json();
  return data
};

const App = () => {

  const countriesInfo = countries();

  return (
    <div>
      <Suspense fallback={<p>Countries Data Loading....</p>}>
        <Countries countriesInfo={countriesInfo} />
      </Suspense>
    </div>
  )
}

export default App
