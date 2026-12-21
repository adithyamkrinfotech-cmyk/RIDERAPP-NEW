import { useState } from 'react';

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return {
    user,
    setUser,
    isAuthenticated,
    setIsAuthenticated,
  };
};

export default useAuth;
