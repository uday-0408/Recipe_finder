import React, { createContext, useContext, useState, useEffect } from 'react';
import { getUserCurrency, setUserCurrency } from '../utils/currencyUtils';

const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState(getUserCurrency());
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const changeCurrency = (newCurrency) => {
    setCurrency(newCurrency);
    setUserCurrency(newCurrency);
    // Trigger a refresh for all price displays
    setRefreshTrigger(prev => prev + 1);
    
    // Also dispatch a custom event for components that use localStorage listener
    window.dispatchEvent(new Event('currencyChange'));
  };

  useEffect(() => {
    // Listen for currency changes from other components
    const handleCurrencyChange = () => {
      const newCurrency = getUserCurrency();
      if (newCurrency !== currency) {
        setCurrency(newCurrency);
        setRefreshTrigger(prev => prev + 1);
      }
    };

    window.addEventListener('currencyChange', handleCurrencyChange);
    return () => window.removeEventListener('currencyChange', handleCurrencyChange);
  }, [currency]);

  return (
    <CurrencyContext.Provider value={{ 
      currency, 
      changeCurrency, 
      refreshTrigger 
    }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};

export default CurrencyContext;