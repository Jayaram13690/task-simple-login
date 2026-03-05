import React from 'react';

interface WelcomeProps {
    username: string;
    onLogout: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ username, onLogout }) => {
    return (
        <div className="welcome-container">
            <h1>Welcome, {username}!</h1>
            <button
                onClick={onLogout}
                style={{ marginTop: '1.5rem', backgroundColor: '#e63946' }}
            >
                Logout
            </button>
        </div>
    );
};

export default Welcome;
