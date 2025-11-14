import React from 'react';
import Header from './Header';

function App() {
  const username = "Chandan";
  
  return (
    <div>
      <Header username={username} />
    </div>
  );
}

export default App;