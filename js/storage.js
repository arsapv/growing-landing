export function getItem(key, fallback = "") {
    return localStorage.getItem(key) ?? fallback;
}

export function setItem(key, value) {
    localStorage.setItem(key, value);
}

export function removeItem(key) {
    localStorage.removeItem(key);
}

export function getSessionNumber(key, fallback = 0) {
    return Number(sessionStorage.getItem(key) ?? fallback);
}

export function setSessionValue(key, value) {
    sessionStorage.setItem(key, String(value));
}