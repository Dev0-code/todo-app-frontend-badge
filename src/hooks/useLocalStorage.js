
import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  const getStoredValue = () => {
    const savedValue = localStorage.getItem(key);
    return savedValue ? JSON.parse(savedValue) : initialValue;
  };

  
  const [value, setValue] = useState(getStoredValue);

  
  const updateValue = (newValue) => {
    setValue(newValue);
    localStorage.setItem(key, JSON.stringify(newValue));
  };

  
  useEffect(() => {
    setValue(getStoredValue());
  }, []);

  return [value, updateValue];
}
