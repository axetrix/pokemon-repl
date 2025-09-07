import { describe, expect, test } from "vitest";
import { cleanInput } from "./repl";
describe.each([
    { input: "  hello  ", expected: ["hello"] },
    { input: "hello   world", expected: ["hello", "world"] },
    {
        input: "  story will end today  ",
        expected: ["story", "will", "end", "today"],
    },
    {
        input: "it    is    never been so    easy to get a big    money ",
        expected: [
            "it",
            "is",
            "never",
            "been",
            "so",
            "easy",
            "to",
            "get",
            "a",
            "big",
            "money",
        ],
    },
])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected: "${expected}"`, () => {
        const actual = cleanInput(input);
        expect(actual).toHaveLength(expected.length);
        for (const index in expected) {
            expect(actual[index]).toBe(expected[index]);
        }
    });
});
