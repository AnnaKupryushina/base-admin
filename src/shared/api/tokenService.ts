export class TokenService {
    static ACCESS_TOKEN_KEY: string = 'access_token';

    static getToken(): string | null {
        return localStorage.getItem(this.ACCESS_TOKEN_KEY);
    }

    static setToken(token: string): void {
        localStorage.setItem(this.ACCESS_TOKEN_KEY, token);
    }

    static removeToken(): void {
        localStorage.removeItem(this.ACCESS_TOKEN_KEY);
    }
}
