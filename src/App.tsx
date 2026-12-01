import { Suspense } from 'react';
import './App.css';
import type { CountryType } from './type';
import Countries from './components/Countries/Countries'


const fetchCountries = async (): Promise<CountryType[]> => {
  const res = await fetch('https://openapi.programming-hero.com/api/all');
  const data = await res.json();
  return data; // the API returns the array directly
};

// Created once at module level, so it is not re-fetched on every render
const countriesPromise = fetchCountries();

function App() {
  return (
    <>
      <h2>Explore the world</h2>
      <Suspense fallback={<div>Mahin Loading.....</div>}>
        <Countries countriesPromise={countriesPromise} />
      </Suspense>
    </>
  );
}

export default App;