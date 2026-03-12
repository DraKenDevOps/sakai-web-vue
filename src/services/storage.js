export class BrowserStorage {
    constructor(bstype) {}
    setItem(key, data) {
        if (typeof window !== "undefined") {
            if (typeof data == "object") data = JSON.stringify(data);
            if (typeof data == "number") data = String(data);

            if (this.bstype == "local") localStorage.setItem(key, data);
            if (this.bstype == "session") sessionStorage.setItem(key, data);
        }
    }
    getItem(key) {
        let value = "";
        if (typeof window !== "undefined") {
            if (this.bstype == "local") value = localStorage.getItem(key);
            if (this.bstype == "session") value = sessionStorage.getItem(key);
        }
        return value;
    }
    removeItem(key) {
        if (typeof window !== "undefined") {
            if (this.bstype == "local") localStorage.removeItem(key);
            if (this.bstype == "session") sessionStorage.removeItem(key);
        }
    }
    clearAll() {
        if (typeof window !== "undefined") {
            if (this.bstype == "local") localStorage.clear();
            if (this.bstype == "session") sessionStorage.clear();
        }
    }
}
