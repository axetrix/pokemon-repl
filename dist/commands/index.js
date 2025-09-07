import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapB } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
export function getCommands() {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays 20 location areas in the Pokemon world",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays 20 previous location areas in the Pokemon world",
            callback: commandMapB,
        },
        explore: {
            name: "explore",
            description: "Get information about encountered pokemons in a location area",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Try to catch a pokemon by name",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Try to inspect a pokemon that you have caught",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Displays a list of all pokemons",
            callback: commandPokedex,
        },
    };
}
