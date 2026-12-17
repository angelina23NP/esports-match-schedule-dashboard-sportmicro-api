import React from 'react';
import MatchList from '../components/MatchList';

const Home: React.FC = () => {
  return (
    <div className='container'>
      <h1>Esports Match Schedule Dashboard</h1>
      <MatchList />
    </div>
  );
};

export default Home;