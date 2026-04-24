import React from 'react';
import './LoadingComman.scss';

const LoadingComman = () => {
  return (
    <div className='loading'>
      <div className='loading-container'>
        <div className="lds-ellipsis">
          <div></div><div></div><div></div><div></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingComman;
