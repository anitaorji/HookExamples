import React from 'react'
import { useEffect } from 'react'

const TestUseEffect = () => {
    useEffect(() => {
        console.log('Component mounted or updated');
    }, []);
        
  return (
    <div>
        <h2>Test UseEffect Component</h2>
        <p>This component is designed to test the useEffect hook in React.</p>
        <p>Make sure to implement the useEffect logic here as needed.</p>

    </div>
  );
}

export default TestUseEffect