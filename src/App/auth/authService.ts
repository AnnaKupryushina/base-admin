import axios from 'axios';
import getPkce from 'oauth-pkce';
import queryString from 'query-string';

const clientId = 'public-client-react-app';
const redirectUri = 'http://127.0.0.1:3000/login';
const authServerUrl = 'http://localhost:8080/oauth2';

export const getAuthorizationUrl = async () => {
    return new Promise((resolve, reject) => {
        getPkce(43, (error, { verifier, challenge }) => {
            if (error) {
                reject(error);
                return;
            }

            localStorage.setItem('code_verifier', verifier);

            const params = queryString.stringify({
                client_id: clientId,
                response_type: 'code',
                scope: 'openid',
                redirect_uri: redirectUri,
                code_challenge: challenge,
                code_challenge_method: 'S256'
            });

            const authUrl = `${authServerUrl}/authorize?${params}`;
            resolve(authUrl);
        });
    });
};


export const fetchToken = async (code: string) => {
    const codeVerifier = localStorage.getItem('code_verifier');

    const params = new URLSearchParams();
    params.append('grant_type', 'authorization_code');
    params.append('client_id', clientId);
    params.append('code', code);
    params.append('redirect_uri', redirectUri);
    params.append('code_verifier', codeVerifier);

    const response = await axios.post(`${authServerUrl}/token`, params);
    return response.data;
};

export const isAuthenticated = () => {
    const token = localStorage.getItem('access_token');
    return !!token;
};
