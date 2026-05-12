import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { handleLineCallback } from '../lib/lineAuth';

const AuthCallback: React.FC = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const isProcessingRef = useRef(false);
  const hasProcessedRef = useRef(false);

  useEffect(() => {
    // Prevent duplicate processing
    if (isProcessingRef.current || hasProcessedRef.current) {
      return;
    }

    const handleCallback = async () => {
      // Mark as processing to prevent race conditions
      isProcessingRef.current = true;

      try {
        // Get code and state from URL parameters
        // LINE OAuth returns params in query string (?), not in hash
        const searchParams = new URLSearchParams(window.location.search);
        const hashParams = new URLSearchParams(window.location.hash.split('?')[1]);
        
        // Try search params first (for LINE callback), then hash params (for HashRouter)
        const code = searchParams.get('code') || hashParams.get('code');
        const state = searchParams.get('state') || hashParams.get('state');
        const errorParam = searchParams.get('error') || hashParams.get('error');
        const errorDescription = searchParams.get('error_description') || hashParams.get('error_description');
        
        if (errorParam) {
          throw new Error(errorDescription || 'LINE Login failed');
        }

        if (!code || !state) {
          throw new Error('Missing authorization code or state');
        }

        // Clear the URL parameters immediately to prevent reuse
        window.history.replaceState({}, document.title, window.location.pathname + window.location.hash.split('?')[0]);

        // Handle LINE callback and create user session
        const result = await handleLineCallback(code, state);
        
        // Mark as successfully processed
        hasProcessedRef.current = true;
        
        // Create user object for AuthContext
        const user = {
          id: result.profile.userId,
          name: result.profile.displayName || 'LINE User',
          email: '', // LINE basic profile doesn't include email
          avatar: result.profile.pictureUrl || '',
          role: result.role === 'teacher' ? 'admin' : 'student',
          credits: 0, // New users start with 0 credits
          activePlan: undefined,
          bookings: [],
          phone: '',
          address: '',
          pointHistory: []
        };
        
        // Store user in localStorage for AuthContext
        localStorage.setItem('aura_user', JSON.stringify(user));
        
        // Redirect based on user role
        const redirectPath = result.role === 'teacher' ? '/admin' : '/profile';
        navigate(redirectPath, { replace: true });
      } catch (err: any) {
        console.error('LINE authentication error:', err);
        setError(err.message || 'Failed to exchange code for token');
        setLoading(false);
        hasProcessedRef.current = true;
      } finally {
        isProcessingRef.current = false;
      }
    };

    handleCallback();
  }, []); // Empty dependency array - only run once on mount

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '20px'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          border: '5px solid #f3f3f3',
          borderTop: '5px solid #06C755',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <p style={{ marginTop: '20px', fontSize: '18px', color: '#666' }}>
          Authenticating with LINE...
        </p>
        <style>{
          `
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          `
        }</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '20px'
      }}>
        <div style={{
          backgroundColor: '#fee',
          border: '1px solid #fcc',
          borderRadius: '8px',
          padding: '20px',
          maxWidth: '500px',
          textAlign: 'center'
        }}>
          <h2 style={{ color: '#c00', marginBottom: '10px' }}>Authentication Error</h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>{error}</p>
          <button
            onClick={() => navigate('/login')}
            style={{
              backgroundColor: '#06C755',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default AuthCallback;
