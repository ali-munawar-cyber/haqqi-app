import React, { useEffect, useState, createContext, useContext } from 'react';
interface AuthContextType {
  isAdmin: boolean;
  isPolicyMaker: boolean;
  isEntity: boolean;
  entityName: string | null;
  login: (u: string, p: string) => boolean;
  logout: () => void;
  policyLogin: (u: string, p: string) => boolean;
  policyLogout: () => void;
  entityLogin: (u: string, p: string) => boolean;
  entityLogout: () => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
const ENTITY_CREDENTIALS: Record<
  string,
  {
    password: string;
    name: string;
  }> =
{
  ngo: {
    password: 'ngo',
    name: 'NGO'
  },
  embassy: {
    password: 'embassy',
    name: 'Embassy'
  },
  mol: {
    password: 'mol',
    name: 'Ministry of Labour'
  }
};
export function AuthProvider({ children }: {children: React.ReactNode;}) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPolicyMaker, setIsPolicyMaker] = useState(false);
  const [isEntity, setIsEntity] = useState(false);
  const [entityName, setEntityName] = useState<string | null>(null);
  useEffect(() => {
    const savedAuth = localStorage.getItem('haqqi-admin');
    if (savedAuth === 'true') {
      setIsAdmin(true);
    }
    const savedPolicy = localStorage.getItem('haqqi-policy');
    if (savedPolicy === 'true') {
      setIsPolicyMaker(true);
    }
    const savedEntity = localStorage.getItem('haqqi-entity');
    if (savedEntity) {
      setIsEntity(true);
      setEntityName(savedEntity);
    }
  }, []);
  const login = (u: string, p: string) => {
    if (u === 'admin' && p === 'admin') {
      setIsAdmin(true);
      localStorage.setItem('haqqi-admin', 'true');
      return true;
    }
    return false;
  };
  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('haqqi-admin');
  };
  const policyLogin = (u: string, p: string) => {
    if (u === 'policy' && p === 'policy') {
      setIsPolicyMaker(true);
      localStorage.setItem('haqqi-policy', 'true');
      return true;
    }
    return false;
  };
  const policyLogout = () => {
    setIsPolicyMaker(false);
    localStorage.removeItem('haqqi-policy');
  };
  const entityLogin = (u: string, p: string) => {
    const cred = ENTITY_CREDENTIALS[u.toLowerCase()];
    if (cred && cred.password === p) {
      setIsEntity(true);
      setEntityName(cred.name);
      localStorage.setItem('haqqi-entity', cred.name);
      return true;
    }
    return false;
  };
  const entityLogout = () => {
    setIsEntity(false);
    setEntityName(null);
    localStorage.removeItem('haqqi-entity');
  };
  return (
    <AuthContext.Provider
      value={{
        isAdmin,
        isPolicyMaker,
        isEntity,
        entityName,
        login,
        logout,
        policyLogin,
        policyLogout,
        entityLogin,
        entityLogout
      }}>
      
      {children}
    </AuthContext.Provider>);

}
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}