import { jwtDecode } from "jwt-decode";

export class TokenService {
    static ACCESS_TOKEN_KEY: string = 'access_token';

    static get(): string | null {
        const token = localStorage.getItem(this.ACCESS_TOKEN_KEY);

        if (token) {
            const expirationUTC = (jwtDecode(token)?.exp ?? '').toString();
        
            const expired = Date.parse(expirationUTC) < Date.now();
    
            if (expired) {
                this.remove();
    
                return null;
            } else {
                
                return token;
            }
        }

        return null;
    };

    static set(token: string): void {
        localStorage.setItem(this.ACCESS_TOKEN_KEY, token);
    };

    static remove(): void {
        localStorage.removeItem(this.ACCESS_TOKEN_KEY);
    };
}
