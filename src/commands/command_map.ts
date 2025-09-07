import type { State } from "../state";

async function fetchLocationsAndShowResults(state: State, url?: string) {
  const locations = await state.api.fetchLocations(url);

  state.nextLocationsURL = locations.next;

  state.prevLocationsURL = locations.previous;

  for (const { name, url } of locations.results) {
    console.log(name);
  }
}

export async function commandMap(state: State) {
  await fetchLocationsAndShowResults(state, state.nextLocationsURL);
}

export async function commandMapB(state: State) {
  if (!state.prevLocationsURL) {
    console.log("No previous locations");
    return;
  }

  await fetchLocationsAndShowResults(state, state.prevLocationsURL);
}
