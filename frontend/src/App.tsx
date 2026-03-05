import React, { useState, useEffect } from 'react';
import Login from './Login';
import Welcome from './Welcome';

const App: React.FC = () => {
    const [username, setUsername] = useState<string | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem('username');
        if (stored) {
            setUsername(stored);
        }
    }, []);

    const handleLoginSuccess = (name: string) => {
        localStorage.setItem('username', name);
        setUsername(name);
    };

    const handleLogout = () => {
        localStorage.removeItem('username');
        setUsername(null);
    };

    return (
        <div className="app-container" style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
            {username ? (
                <Welcome username={username} onLogout={handleLogout} />
            ) : (
                <Login onSuccess={handleLoginSuccess} />
            )}
        </div>
    );
};

export default App;
