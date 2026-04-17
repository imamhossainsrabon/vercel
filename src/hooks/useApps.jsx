import React, { useEffect, useState } from 'react';

const useApps = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://vercel-wine-alpha.vercel.app/data.json");
      const data = await res.json();    
      setTimeout(() => {
          setApps(data);
          setLoading(false)        
      }, 100);  
    };
    fetchData();
    
  }, []);
    return {apps, loading}
};

export default useApps;