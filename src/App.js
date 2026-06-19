import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.css';
import HomeTab from './HomeTab';
import Navigation from './Navigation';
import Board from './Board';
import './App.css';

function App() {
  const [selectedTab, setSelectedTab] = useState('home');

  function renderTabContent() {
    switch(selectedTab) {
      case 'home':
      default:
        return <HomeTab />;
      case 'shipping-requests':
        return <Board />;
    }
  }

  return (
    <div className="App">
      <Navigation
        onClick={(tabName) => setSelectedTab(tabName)}
        selectedTab={selectedTab}
      />

      <div className="App-body">
        {renderTabContent()}
      </div>
    </div>
  );
}

export default App;
