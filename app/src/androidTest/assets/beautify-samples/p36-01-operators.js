// AutoJs6 feedback-680 P36: logical assignment and the newer operators stay whole when the code is formatted.
var options = { nested: { value: 1 }, list: [4], fn: function (a, b) { return a + b; } };
options.retries ??= 3;
options.name ||= "default";
options.enabled &&= options.retries > 0;
let n = 2;
n **= 10;
n >>>= 1;
n |= 0x0f;
n &= 0xff;
n ^= 1;
n <<= 2;
n >>= 1;
n %= 7;
const deep = options?.nested?.value ?? "none";
const call = options.fn?.(1, 2);
const index = options.list?.[0];
const power = 2 ** 3 ** 2;
const square = (x) => x ** 2;
const add = (...values) => values.reduce((sum, v) => sum + v, 0);
const merged = { ...options, extra: [...[1, 2], ...[3]] };
const million = 1_000_000;
const big = 9_007_199_254_740_993n;
const hex = 0xff_ffn;
class Counter {
    #count = 0;
    static #instances = 0;
    #step() { return ++this.#count; }
    static has(object) { return #count in object; }
    get value() { return this.#step() + Counter.#instances; }
}
console.log(deep, call, index, power, square(3), add(1, 2), merged, million, big, hex, Counter.has(new Counter()));
