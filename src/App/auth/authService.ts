import getPkce from 'oauth-pkce';
import queryString from 'query-string';
import {$api} from '../../shared/api/api';

const clientId = 'public-client-react-app';
const redirectUri = 'http://127.0.0.1:3000';
const authServerUrl = 'http://localhost:8080/oauth2';

export const getAuthorizationUrl = async () => {
    return new Promise((resolve, reject) => {
        getPkce(43, (error, { verifier, challenge }) => {
            if (error) {
                reject(error);
                return;
            }
            console.log('Code Verifier and Challenge:', verifier, challenge);

            localStorage.setItem('code_verifier', verifier);
            console.log('verifier in localStorage:', verifier);

            const params = queryString.stringify({
                client_id: clientId,
                response_type: 'code',
                scope: 'openid',
                redirect_uri: redirectUri,
                code_challenge: challenge,
                code_challenge_method: 'S256'
            });

            const authUrl = `${authServerUrl}/authorize?${params}`;
            console.log('Authorization URL:', authUrl);
            resolve(authUrl);
        });
    });
};

export const fetchToken = async (code) => {
    const codeVerifier = localStorage.getItem('code_verifier');
    if (!codeVerifier) {
        throw new Error('Code verifier not found in local storage');
    }

    console.log('Code Verifier:', codeVerifier);

    const params = queryString.stringify({
        grant_type: 'authorization_code',
        client_id: clientId,
        code: code,
        redirect_uri: redirectUri,
        code_verifier: codeVerifier
    });

    try {
        console.log('Fetching token with params:', params);
        const response = await $api.post(`${authServerUrl}/token?${params}`);
        console.log('Token Response:', response);

        const { access_token } = response.data;

        if (!access_token) {
            console.error('token not found', response.data);
            throw new Error('Access token not found in response');
        }

        localStorage.setItem('access_token', access_token);
        console.log('Access token saved:', access_token);

        return response.data;
    } catch (error) {
        console.error('Error in fetchToken:', error);
        throw error;
    }
};

export const isAuthenticated = () => {
    const token = localStorage.getItem('access_token');
    console.log('Is Authenticated:', !!token);
    return !!token;
};
