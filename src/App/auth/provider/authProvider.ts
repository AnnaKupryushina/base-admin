import getPkce from 'oauth-pkce';
import queryString from 'query-string';
import { Dispatch } from 'react';
import { authActions } from 'App/auth/model/slice/authSlice';
import { $api } from 'shared/api/api';
import { clientId, redirectUri, authServerUrl } from '../authConfig';

export class AuthProvider {
    private dispatch: Dispatch<any>;

    constructor(dispatch: Dispatch<any>) {
        this.dispatch = dispatch;
    }

    private async getAuthorizationUrl(): Promise<string> {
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

    async onLogin() {
        try {
            const authUrl = await this.getAuthorizationUrl();
            window.location.href = authUrl;
        } catch (error) {
            console.error('Error getting authorization URL:', error);
        }
    }

    async onLogout() {
        localStorage.removeItem('access_token');
        this.dispatch(authActions.setAuthState({ isAuthorized: false, isAuthChecked: true }));
    }

    async handleAuthCode(code: string) {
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

        try {
            const response = await $api.post(`${authServerUrl}/token`, params);
            const { access_token } = response.data;

            if (!access_token) {
                throw new Error('Access token not found in response');
            }

            localStorage.setItem('access_token', access_token);
            this.dispatch(authActions.setAuthState({ isAuthorized: true, isAuthChecked: true }));
        } catch (error) {
            console.error('Error fetching token:', error);
            this.dispatch(authActions.setAuthState({ isAuthorized: false, isAuthChecked: true }));
        }
    }
}
