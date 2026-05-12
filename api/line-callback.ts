import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { code, state, redirect_uri } = req.body;

    if (!code || !state) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    // LINE OAuth token endpoint
    const tokenResponse = await fetch('https://api.line.me/oauth2/v2.1/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code: code,
        redirect_uri: redirect_uri || process.env.LINE_CALLBACK_URL || '',
        client_id: process.env.LINE_CHANNEL_ID || '',
        client_secret: process.env.LINE_CHANNEL_SECRET || '',
      }),
    });

    if (!tokenResponse.ok) {
      const errorData = await tokenResponse.text();
      console.error('LINE token exchange error:', errorData);
      return res.status(tokenResponse.status).json({ 
        error: 'Failed to exchange code for token',
        details: errorData 
      });
    }

    const authData = await tokenResponse.json();

    // Get user profile
    const profileResponse = await fetch('https://api.line.me/v2/profile', {
      headers: {
        'Authorization': `Bearer ${authData.access_token}`,
      },
    });

    if (!profileResponse.ok) {
      return res.status(profileResponse.status).json({ 
        error: 'Failed to get user profile' 
      });
    }

    const lineProfile = await profileResponse.json();

    // Return the authentication data
    return res.status(200).json({
      profile: lineProfile,
      access_token: authData.access_token,
      refresh_token: authData.refresh_token,
      expires_in: authData.expires_in,
      id_token: authData.id_token,
      token_type: authData.token_type,
      scope: authData.scope
    });
  } catch (error: any) {
    console.error('LINE callback error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
}
