import { jwtDecode } from "jwt-decode";

import { TokenInfo } from "./type";

export class TokenService {
    static ACCESS_TOKEN_KEY: string = 'access_token';

    static getExpirationTime(token: string): string | null {
        try {
            const decoded = jwtDecode(token) as TokenInfo;
    
            return String(decoded?.exp) || null;
        } catch (e) {
            return null;
        }
    };

    static get(): string | null {
        const token = localStorage.getItem(this.ACCESS_TOKEN_KEY);
        const expirationUTC = this.getExpirationTime(token);
        
        const expired = Date.parse(expirationUTC) < Date.now();

        if (expired) {
            this.remove();

            return null;
        } else {
            
            return token;
        }
    };

    static set(token: string): void {
        localStorage.setItem(this.ACCESS_TOKEN_KEY, token);
    };

    static remove(): void {
        localStorage.removeItem(this.ACCESS_TOKEN_KEY);
    };
}
