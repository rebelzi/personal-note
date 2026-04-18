const TOKEN_KEY = "accessToken";

export function getAccessToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function putAccessToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
}

export function deleteAccessToken() {
    localStorage.removeItem(TOKEN_KEY);
}