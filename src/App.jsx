import { useState, useEffect } from 'react';
import './App.css';

import BeeLoadingScreen from './components/BeeLoadingScreen';
import BuzzfluenceLanding from './components/BuzzfluenceLanding';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let pageLoaded = false;
    let minTimePassed = false;

    const hideLoader = () => {
      if (pageLoaded && minTimePassed) {
        setIsLoading(false);
      }
    };

    // Detect full page load
    const handleLoad = () => {
      pageLoaded = true;
      hideLoader();
    };

    // Minimum loader duration (3 seconds)
    const timer = setTimeout(() => {
      minTimePassed = true;
      hideLoader();
    }, 3000);

    // If already loaded
    if (document.readyState === 'complete') {
      pageLoaded = true;
    } else {
      window.addEventListener('load', handleLoad);
    }

    hideLoader();

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  return (
    <>
      {isLoading ? (
        <BeeLoadingScreen />
      ) : (
        <BuzzfluenceLanding />
      )}
    </>
  );
}

export default App;