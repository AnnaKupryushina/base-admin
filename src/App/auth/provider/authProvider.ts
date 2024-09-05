import getPkce from 'oauth-pkce';
import queryString from 'query-string';
import { authActions } from 'App/auth/model/slice/authSlice';
import { clientId, redirectUri, authServerUrl } from '../authConfig';
import { fetchToken } from '../authService';
import { TokenService } from 'shared/api/tokenService';
import { createReduxStore } from 'app/providers/StoreProvider/config/store';

const store = createReduxStore();

export class AuthProvider {
    constructor() {}

    static async getAuthorizationUrl(): Promise<string> {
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
    }

    static async onLogin() {
        try {
            const authUrl = await this.getAuthorizationUrl();
            window.location.href = authUrl;
        } catch (error) {
            console.error('Error getting authorization URL:', error);
        }
    }

    static async onLogout() {
        TokenService.removeToken();
        store.dispatch(authActions.setAuthState({ isAuthorized: false, isAuthChecked: true }));
    }

    static async handleAuthCode(code: string) {
        const codeVerifier = localStorage.getItem('code_verifier');
        if (!codeVerifier) {
            throw new Error('Code verifier not found in local storage');
        }

        const params = queryString.stringify({
            grant_type: 'authorization_code',
            client_id: clientId,
            code: code,
            redirect_uri: redirectUri,
            code_verifier: codeVerifier
        });

        const result = await store.dispatch(fetchToken(params));

        if (fetchToken.fulfilled.match(result)) {
            const accessToken = result.payload.access_token;
            if (accessToken) {
                TokenService.setToken(accessToken);
            } else {
                throw new Error('Access token not found in the response');
            }
        } else {
            console.error('Error fetching token:', result.error?.message);
        }
    }
}