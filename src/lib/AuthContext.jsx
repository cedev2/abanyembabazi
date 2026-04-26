import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoadingAuth, setIsLoadingAuth] = useState(true);
    const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(false);
    const [authError, setAuthError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Check for existing session
        const storedUser = localStorage.getItem('adminUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoadingAuth(false);
    }, []);

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('adminUser', JSON.stringify(userData));
        navigate('/admin');
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('adminUser');
        navigate('/admin-login');
    };

    const navigateToLogin = () => {
        navigate('/admin-login');
    };

    return (
        <AuthContext.Provider value={{
            user,
            login,
            logout,
            isLoadingAuth,
            isLoadingPublicSettings,
            authError,
            navigateToLogin
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
