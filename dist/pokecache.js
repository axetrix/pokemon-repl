export class Cache {
    #cache = new Map();
    #reapIntervalId = undefined;
    #interval;
    #reap() {
        const now = Date.now();
        for (const [key, entry] of this.#cache) {
            if (now - entry.createdAt > this.#interval) {
                this.#cache.delete(key);
            }
        }
    }
    #startReapLoop() {
        this.#reapIntervalId = setInterval(this.#reap.bind(this), this.#interval);
    }
    constructor(interval) {
        this.#interval = interval;
        this.#startReapLoop();
    }
    stopReapLoop() {
        if (this.#reapIntervalId) {
            clearInterval(this.#reapIntervalId);
            this.#reapIntervalId = undefined;
        }
    }
    add(key, value) {
        this.#cache.set(key, {
            createdAt: Date.now(),
            value,
        });
    }
    get(key) {
        return this.#cache.get(key)?.value;
    }
}
