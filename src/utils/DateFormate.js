import React from 'react';

const DateFormatContext = React.createContext('yyyy-MM-dd'); // default format

export const DateFormatProvider = ({ children, format }) => {
  return (
    <DateFormatContext.Provider value={format || 'yyyy-MM-dd'}>
      {children}
    </DateFormatContext.Provider>
  );
};

export const useDateFormat = () => React.useContext(DateFormatContext);

export default DateFormatContext;
