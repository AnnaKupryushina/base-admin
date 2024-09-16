import getPkce from 'oauth-pkce';
import queryString from 'query-string';

import { TokenService } from 'shared/api/tokenService';
import { store } from 'app/providers/StoreProvider/ui/StoreProvider';

import { authActions } from '../model/slice/authSlice';
import { authConfig } from '../authConfig';
import { fetchToken } from '../model/services/authService';

const FULL_REDIRECT_URI = `${authConfig.REDIRECT_URI_HOST}/${authConfig.REDIRECT_URI_RELATIVE}`;

const CODE_VERIFIER = 'code_verifier';

export class AuthProvider {
    constructor() {}

    static async getAuthorizationUrl(): Promise<string> {
        return new Promise((resolve, reject) => {
            getPkce(43, (error, { verifier, challenge }) => {
                if (error) {
                    reject(error);
                    return;
                }

                localStorage.setItem(CODE_VERIFIER, verifier);

                const params = queryString.stringify({
                    client_id: authConfig.CLIENT_ID,
                    response_type: 'code',
                    scope: 'openid',
                    redirect_uri: FULL_REDIRECT_URI,
                    code_challenge: challenge,
                    code_challenge_method: 'S256'
                });

                const authUrl = `${authConfig.AUTH_SERVER_URL}/authorize?${params}`;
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
        const codeVerifier = localStorage.getItem(CODE_VERIFIER);

        if (!codeVerifier) {
            throw new Error('Code verifier not found in local storage');
        }

        const params = queryString.stringify({
            grant_type: 'authorization_code',
            client_id: authConfig.CLIENT_ID,
            code: code,
            redirect_uri: FULL_REDIRECT_URI,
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