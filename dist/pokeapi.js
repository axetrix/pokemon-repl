export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    #cache;
    constructor(cache) {
        this.#cache = cache;
    }
    closeCache() {
        this.#cache.stopReapLoop();
    }
    async fetchLocations(pageURL) {
        const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
        const cachedData = this.#cache.get(url);
        if (cachedData) {
            console.log(`Cached locations data for ${url}`);
            return cachedData;
        }
        try {
            const result = await fetch(url);
            if (!result.ok) {
                throw new Error(`Failed to fetch locations: ${result.status}`);
            }
            const data = (await result.json());
            this.#cache.add(url, data);
            return data;
        }
        catch (error) {
            throw new Error(`Error fetching locations: ${error.message}`);
        }
    }
    async fetchLocation(locationName) {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
        const cachedData = this.#cache.get(url);
        if (cachedData) {
            console.log(`Cached location area data for ${url}`);
            return cachedData;
        }
        try {
            const result = await fetch(url);
            if (!result.ok) {
                throw new Error(`Failed to fetch location: ${result.status}`);
            }
            const data = (await result.json());
            this.#cache.add(url, data);
            return data;
        }
        catch (error) {
            throw new Error(`Error fetching location '${locationName}': ${error.message}`);
        }
    }
    async fetchPokemonInfo(pokemon) {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemon}`;
        const cachedData = this.#cache.get(url);
        if (cachedData) {
            console.log(`Cached pokemon info data for ${url}`);
            return cachedData;
        }
        try {
            const result = await fetch(url);
            if (!result.ok) {
                throw new Error(`Failed to fetch pokemon info: ${result.status}`);
            }
            const data = (await result.json());
            this.#cache.add(url, data);
            return data;
        }
        catch (error) {
            throw new Error(`Error fetching pokemon info for '${pokemon}': ${error.message}`);
        }
    }
}
