import { useState } from 'react';
import './App.css';
// import RandomQuote from './components/RandomQuote.jsx'
// import RandomJoke from './components/RandomJoke.jsx'
// import BookSearch from './components/BoookSearch.jsx'
import MovieSearch from './components/MovieSearch.jsx';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        {/* Uncomment if you want quotes */}
        {/* <RandomQuote /> */}
      </div>
      <div>
        {/* Uncomment if you want jokes */}
        {/* <RandomJoke /> */}
        
        {/* Main Movie Search */}
        <MovieSearch />
      </div>
    </>
  );
}

export default App;
