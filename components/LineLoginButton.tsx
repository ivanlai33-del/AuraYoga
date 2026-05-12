import React from 'react';
import { getLineLoginUrl } from '../lib/lineAuth';

interface LineLoginButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export const LineLoginButton: React.FC<LineLoginButtonProps> = ({ 
  className = '',
  children = 'Login with LINE'
}) => {
  const handleLogin = () => {
    const loginUrl = getLineLoginUrl();
    window.location.href = loginUrl;
  };

  return (
    <button
      onClick={handleLogin}
      className={`line-login-button ${className}`}
      style={{
        backgroundColor: '#06C755',
        color: 'white',
        border: 'none',
        padding: '12px 24px',
        borderRadius: '4px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'background-color 0.3s'
      }}
      onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#05B04A'}
      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#06C755'}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2C6.48 2 2 5.88 2 10.66c0 2.84 1.79 5.32 4.48 6.88-.19.84-.61 2.97-.7 3.35-.11.48.17.47.36.34.14-.09 2.26-1.49 3.16-2.08.53.07 1.08.11 1.65.11 5.52 0 10-3.88 10-8.66S17.52 2 12 2z" />
      </svg>
      {children}
    </button>
  );
};

export default LineLoginButton;
