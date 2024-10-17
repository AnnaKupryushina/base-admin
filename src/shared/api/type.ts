export interface TokenInfo {
    aud: string;
    exp: number;
    iat: number;
    iss: string;
    nbf: number;
    roles: string[];
    scope: string[];
    sub: string;
}
