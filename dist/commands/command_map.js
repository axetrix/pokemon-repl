async function fetchLocationsAndShowResults(state, url) {
    const locations = await state.api.fetchLocations(url);
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    for (const { name, url } of locations.results) {
        console.log(name);
    }
}
export async function commandMap(state) {
    await fetchLocationsAndShowResults(state, state.nextLocationsURL);
}
export async function commandMapB(state) {
    if (!state.prevLocationsURL) {
        console.log("No previous locations");
        return;
    }
    await fetchLocationsAndShowResults(state, state.prevLocationsURL);
}
