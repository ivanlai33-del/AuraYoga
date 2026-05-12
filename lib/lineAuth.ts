import { getUserRole, UserRole } from './teacherWhitelist';

const LINE_CHANNEL_ID = import.meta.env.VITE_LINE_CHANNEL_ID || '2008993755';
const LINE_CALLBACK_URL = import.meta.env.VITE_LINE_CALLBACK_URL || `${window.location.origin}/#/auth/callback`;

export interface LineProfile {
  userId: string;
  displayName: string;
  pictureUrl?: string;
  statusMessage?: string;
}

export interface LineAuthResponse {
  access_token: string;
  expires_in: number;
  id_token: string;
  refresh_token: string;
  scope: string;
  token_type: string;
}

// Generate LINE Login URL
export function getLineLoginUrl(): string {
  const state = generateRandomState();
  const nonce = generateRandomState();
  
  // Store state in sessionStorage for verification
  sessionStorage.setItem('line_oauth_state', state);
  sessionStorage.setItem('line_oauth_nonce', nonce);
  
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: LINE_CHANNEL_ID,
    redirect_uri: LINE_CALLBACK_URL,
    state: state,
    scope: 'profile openid',
    nonce: nonce,
  });
  
  return `https://access.line.me/oauth2/v2.1/authorize?${params.toString()}`;
}

// Handle LINE OAuth callback - Remove anonymous login
export async function handleLineCallback(code: string, state: string) {
    // Verify state
  const storedState = sessionStorage.getItem('line_oauth_state');
  if (state !== storedState) {
    throw new Error('Invalid state parameter');
  }

  // Call our backend API endpoint instead of directly calling LINE API
  const response = await fetch('/api/line-callback', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      code,
      state,
      redirect_uri: LINE_CALLBACK_URL
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to exchange code for token');
  }

  const authData = await response.json();
  const { profile: lineProfile, access_token, refresh_token } = authData;

  // Determine user role
  const userRole: UserRole = getUserRole(lineProfile.userId);

  // Store tokens in localStorage
  localStorage.setItem('line_user_profile', JSON.stringify(lineProfile));
  localStorage.setItem('line_access_token', access_token);
  if (refresh_token) {
    localStorage.setItem('line_refresh_token', refresh_token);
  }
  localStorage.setItem('user_role', userRole);

  // Clean up
  sessionStorage.removeItem('line_oauth_state');
  sessionStorage.removeItem('line_oauth_nonce');
  return { profile: lineProfile, role: userRole };
  }

// Logout
export async function logout() {
  localStorage.removeItem('line_user_profile');
  localStorage.removeItem('line_access_token');
  localStorage.removeItem('line_refresh_token');
    localStorage.removeItem('user_role');
}

// Helper function to generate random state
function generateRandomState(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

// Check if user is authenticated
export async function getCurrentUser() {
  const profileStr = localStorage.getItem('line_user_profile');
  
  if (!profileStr) return null;
  
  try {
    const profile = JSON.parse(profileStr);
    const role = localStorage.getItem('user_role') as UserRole || 'member';
    return { profile, role };  } catch {
    return null;
  }
}
