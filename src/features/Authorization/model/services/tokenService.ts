import { jwtDecode } from "jwt-decode";

export class TokenService {
    static TOKEN_STORAGE_KEY: string = 'auth_tokens';

    static get(): string | null {
        const tokens = this.getTokens();
        if (tokens?.accessToken) {
            const expirationUTC = (jwtDecode(tokens.accessToken)?.exp ?? '').toString();
            const expired = Date.parse(expirationUTC) < Date.now();
            if (expired) {
                this.remove();
                return null;
            } else {
                return tokens.accessToken;
            }
        }
        return null;
    }

    static getIdToken(): string | null {
        return this.getTokens()?.idToken ?? null;
    }

    static set(accessToken: string, idToken: string): void {
        const tokens = { accessToken, idToken };
        localStorage.setItem(this.TOKEN_STORAGE_KEY, JSON.stringify(tokens));
    }

    static remove(): void {
        localStorage.removeItem(this.TOKEN_STORAGE_KEY);
    }

   static getTokens(): { accessToken: string; idToken: string } | null {
        const storedTokens = localStorage.getItem(this.TOKEN_STORAGE_KEY);
        return storedTokens ? JSON.parse(storedTokens) : null;
    }
}
