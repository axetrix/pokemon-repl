import { findCommand } from "./state.js";
export function cleanInput(input) {
    return input.trim().toLowerCase().split(/\s+/);
}
export function startREPL(state) {
    const rl = state.interface;
    rl.prompt();
    rl.on("line", async (input) => {
        const inputArray = cleanInput(input);
        if (inputArray.length === 0) {
            rl.prompt();
            return;
        }
        const [commandName, ...args] = inputArray;
        const command = findCommand(commandName, state);
        if (command) {
            try {
                await command.callback(state, ...args);
            }
            catch (error) {
                console.error(`Error executing command: ${error}`);
            }
        }
        else {
            console.log(`Unknown command`);
        }
        rl.prompt();
    });
}
