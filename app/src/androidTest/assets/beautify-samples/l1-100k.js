// chunk 0
var cfg0 = { id: 0, name: 'chunk 0', tags: ['a', 'b'], nested: { ok: true, n: 0 } };
function work0(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item0 {
    constructor(v) { this.v = v ?? 0; }
    get label() { return `item ${this.v} of 0`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick0 = ({ a, b }, ...rest) => [a, b, ...rest];
const re0 = /^item\s(\d+)$/i;
if (re0.test(new Item0(1).label)) { log(work0([1, 2, 3], { mode: 'a' })); }
// chunk 1
var cfg1 = { id: 1, name: 'chunk 1', tags: ['a', 'b'], nested: { ok: true, n: 1 } };
function work1(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item1 {
    constructor(v) { this.v = v ?? 1; }
    get label() { return `item ${this.v} of 1`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick1 = ({ a, b }, ...rest) => [a, b, ...rest];
const re1 = /^item\s(\d+)$/i;
if (re1.test(new Item1(1).label)) { log(work1([1, 2, 3], { mode: 'a' })); }
// chunk 2
var cfg2 = { id: 2, name: 'chunk 2', tags: ['a', 'b'], nested: { ok: true, n: 2 } };
function work2(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item2 {
    constructor(v) { this.v = v ?? 2; }
    get label() { return `item ${this.v} of 2`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick2 = ({ a, b }, ...rest) => [a, b, ...rest];
const re2 = /^item\s(\d+)$/i;
if (re2.test(new Item2(1).label)) { log(work2([1, 2, 3], { mode: 'a' })); }
// chunk 3
var cfg3 = { id: 3, name: 'chunk 3', tags: ['a', 'b'], nested: { ok: true, n: 3 } };
function work3(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item3 {
    constructor(v) { this.v = v ?? 3; }
    get label() { return `item ${this.v} of 3`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick3 = ({ a, b }, ...rest) => [a, b, ...rest];
const re3 = /^item\s(\d+)$/i;
if (re3.test(new Item3(1).label)) { log(work3([1, 2, 3], { mode: 'a' })); }
// chunk 4
var cfg4 = { id: 4, name: 'chunk 4', tags: ['a', 'b'], nested: { ok: true, n: 4 } };
function work4(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item4 {
    constructor(v) { this.v = v ?? 4; }
    get label() { return `item ${this.v} of 4`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick4 = ({ a, b }, ...rest) => [a, b, ...rest];
const re4 = /^item\s(\d+)$/i;
if (re4.test(new Item4(1).label)) { log(work4([1, 2, 3], { mode: 'a' })); }
// chunk 5
var cfg5 = { id: 5, name: 'chunk 5', tags: ['a', 'b'], nested: { ok: true, n: 5 } };
function work5(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item5 {
    constructor(v) { this.v = v ?? 5; }
    get label() { return `item ${this.v} of 5`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick5 = ({ a, b }, ...rest) => [a, b, ...rest];
const re5 = /^item\s(\d+)$/i;
if (re5.test(new Item5(1).label)) { log(work5([1, 2, 3], { mode: 'a' })); }
// chunk 6
var cfg6 = { id: 6, name: 'chunk 6', tags: ['a', 'b'], nested: { ok: true, n: 6 } };
function work6(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item6 {
    constructor(v) { this.v = v ?? 6; }
    get label() { return `item ${this.v} of 6`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick6 = ({ a, b }, ...rest) => [a, b, ...rest];
const re6 = /^item\s(\d+)$/i;
if (re6.test(new Item6(1).label)) { log(work6([1, 2, 3], { mode: 'a' })); }
// chunk 7
var cfg7 = { id: 7, name: 'chunk 7', tags: ['a', 'b'], nested: { ok: true, n: 7 } };
function work7(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item7 {
    constructor(v) { this.v = v ?? 7; }
    get label() { return `item ${this.v} of 7`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick7 = ({ a, b }, ...rest) => [a, b, ...rest];
const re7 = /^item\s(\d+)$/i;
if (re7.test(new Item7(1).label)) { log(work7([1, 2, 3], { mode: 'a' })); }
// chunk 8
var cfg8 = { id: 8, name: 'chunk 8', tags: ['a', 'b'], nested: { ok: true, n: 8 } };
function work8(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item8 {
    constructor(v) { this.v = v ?? 8; }
    get label() { return `item ${this.v} of 8`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick8 = ({ a, b }, ...rest) => [a, b, ...rest];
const re8 = /^item\s(\d+)$/i;
if (re8.test(new Item8(1).label)) { log(work8([1, 2, 3], { mode: 'a' })); }
// chunk 9
var cfg9 = { id: 9, name: 'chunk 9', tags: ['a', 'b'], nested: { ok: true, n: 9 } };
function work9(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item9 {
    constructor(v) { this.v = v ?? 9; }
    get label() { return `item ${this.v} of 9`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick9 = ({ a, b }, ...rest) => [a, b, ...rest];
const re9 = /^item\s(\d+)$/i;
if (re9.test(new Item9(1).label)) { log(work9([1, 2, 3], { mode: 'a' })); }
// chunk 10
var cfg10 = { id: 10, name: 'chunk 10', tags: ['a', 'b'], nested: { ok: true, n: 10 } };
function work10(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item10 {
    constructor(v) { this.v = v ?? 10; }
    get label() { return `item ${this.v} of 10`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick10 = ({ a, b }, ...rest) => [a, b, ...rest];
const re10 = /^item\s(\d+)$/i;
if (re10.test(new Item10(1).label)) { log(work10([1, 2, 3], { mode: 'a' })); }
// chunk 11
var cfg11 = { id: 11, name: 'chunk 11', tags: ['a', 'b'], nested: { ok: true, n: 11 } };
function work11(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item11 {
    constructor(v) { this.v = v ?? 11; }
    get label() { return `item ${this.v} of 11`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick11 = ({ a, b }, ...rest) => [a, b, ...rest];
const re11 = /^item\s(\d+)$/i;
if (re11.test(new Item11(1).label)) { log(work11([1, 2, 3], { mode: 'a' })); }
// chunk 12
var cfg12 = { id: 12, name: 'chunk 12', tags: ['a', 'b'], nested: { ok: true, n: 12 } };
function work12(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item12 {
    constructor(v) { this.v = v ?? 12; }
    get label() { return `item ${this.v} of 12`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick12 = ({ a, b }, ...rest) => [a, b, ...rest];
const re12 = /^item\s(\d+)$/i;
if (re12.test(new Item12(1).label)) { log(work12([1, 2, 3], { mode: 'a' })); }
// chunk 13
var cfg13 = { id: 13, name: 'chunk 13', tags: ['a', 'b'], nested: { ok: true, n: 13 } };
function work13(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item13 {
    constructor(v) { this.v = v ?? 13; }
    get label() { return `item ${this.v} of 13`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick13 = ({ a, b }, ...rest) => [a, b, ...rest];
const re13 = /^item\s(\d+)$/i;
if (re13.test(new Item13(1).label)) { log(work13([1, 2, 3], { mode: 'a' })); }
// chunk 14
var cfg14 = { id: 14, name: 'chunk 14', tags: ['a', 'b'], nested: { ok: true, n: 14 } };
function work14(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item14 {
    constructor(v) { this.v = v ?? 14; }
    get label() { return `item ${this.v} of 14`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick14 = ({ a, b }, ...rest) => [a, b, ...rest];
const re14 = /^item\s(\d+)$/i;
if (re14.test(new Item14(1).label)) { log(work14([1, 2, 3], { mode: 'a' })); }
// chunk 15
var cfg15 = { id: 15, name: 'chunk 15', tags: ['a', 'b'], nested: { ok: true, n: 15 } };
function work15(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item15 {
    constructor(v) { this.v = v ?? 15; }
    get label() { return `item ${this.v} of 15`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick15 = ({ a, b }, ...rest) => [a, b, ...rest];
const re15 = /^item\s(\d+)$/i;
if (re15.test(new Item15(1).label)) { log(work15([1, 2, 3], { mode: 'a' })); }
// chunk 16
var cfg16 = { id: 16, name: 'chunk 16', tags: ['a', 'b'], nested: { ok: true, n: 16 } };
function work16(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item16 {
    constructor(v) { this.v = v ?? 16; }
    get label() { return `item ${this.v} of 16`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick16 = ({ a, b }, ...rest) => [a, b, ...rest];
const re16 = /^item\s(\d+)$/i;
if (re16.test(new Item16(1).label)) { log(work16([1, 2, 3], { mode: 'a' })); }
// chunk 17
var cfg17 = { id: 17, name: 'chunk 17', tags: ['a', 'b'], nested: { ok: true, n: 17 } };
function work17(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item17 {
    constructor(v) { this.v = v ?? 17; }
    get label() { return `item ${this.v} of 17`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick17 = ({ a, b }, ...rest) => [a, b, ...rest];
const re17 = /^item\s(\d+)$/i;
if (re17.test(new Item17(1).label)) { log(work17([1, 2, 3], { mode: 'a' })); }
// chunk 18
var cfg18 = { id: 18, name: 'chunk 18', tags: ['a', 'b'], nested: { ok: true, n: 18 } };
function work18(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item18 {
    constructor(v) { this.v = v ?? 18; }
    get label() { return `item ${this.v} of 18`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick18 = ({ a, b }, ...rest) => [a, b, ...rest];
const re18 = /^item\s(\d+)$/i;
if (re18.test(new Item18(1).label)) { log(work18([1, 2, 3], { mode: 'a' })); }
// chunk 19
var cfg19 = { id: 19, name: 'chunk 19', tags: ['a', 'b'], nested: { ok: true, n: 19 } };
function work19(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item19 {
    constructor(v) { this.v = v ?? 19; }
    get label() { return `item ${this.v} of 19`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick19 = ({ a, b }, ...rest) => [a, b, ...rest];
const re19 = /^item\s(\d+)$/i;
if (re19.test(new Item19(1).label)) { log(work19([1, 2, 3], { mode: 'a' })); }
// chunk 20
var cfg20 = { id: 20, name: 'chunk 20', tags: ['a', 'b'], nested: { ok: true, n: 20 } };
function work20(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item20 {
    constructor(v) { this.v = v ?? 20; }
    get label() { return `item ${this.v} of 20`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick20 = ({ a, b }, ...rest) => [a, b, ...rest];
const re20 = /^item\s(\d+)$/i;
if (re20.test(new Item20(1).label)) { log(work20([1, 2, 3], { mode: 'a' })); }
// chunk 21
var cfg21 = { id: 21, name: 'chunk 21', tags: ['a', 'b'], nested: { ok: true, n: 21 } };
function work21(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item21 {
    constructor(v) { this.v = v ?? 21; }
    get label() { return `item ${this.v} of 21`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick21 = ({ a, b }, ...rest) => [a, b, ...rest];
const re21 = /^item\s(\d+)$/i;
if (re21.test(new Item21(1).label)) { log(work21([1, 2, 3], { mode: 'a' })); }
// chunk 22
var cfg22 = { id: 22, name: 'chunk 22', tags: ['a', 'b'], nested: { ok: true, n: 22 } };
function work22(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item22 {
    constructor(v) { this.v = v ?? 22; }
    get label() { return `item ${this.v} of 22`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick22 = ({ a, b }, ...rest) => [a, b, ...rest];
const re22 = /^item\s(\d+)$/i;
if (re22.test(new Item22(1).label)) { log(work22([1, 2, 3], { mode: 'a' })); }
// chunk 23
var cfg23 = { id: 23, name: 'chunk 23', tags: ['a', 'b'], nested: { ok: true, n: 23 } };
function work23(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item23 {
    constructor(v) { this.v = v ?? 23; }
    get label() { return `item ${this.v} of 23`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick23 = ({ a, b }, ...rest) => [a, b, ...rest];
const re23 = /^item\s(\d+)$/i;
if (re23.test(new Item23(1).label)) { log(work23([1, 2, 3], { mode: 'a' })); }
// chunk 24
var cfg24 = { id: 24, name: 'chunk 24', tags: ['a', 'b'], nested: { ok: true, n: 24 } };
function work24(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item24 {
    constructor(v) { this.v = v ?? 24; }
    get label() { return `item ${this.v} of 24`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick24 = ({ a, b }, ...rest) => [a, b, ...rest];
const re24 = /^item\s(\d+)$/i;
if (re24.test(new Item24(1).label)) { log(work24([1, 2, 3], { mode: 'a' })); }
// chunk 25
var cfg25 = { id: 25, name: 'chunk 25', tags: ['a', 'b'], nested: { ok: true, n: 25 } };
function work25(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item25 {
    constructor(v) { this.v = v ?? 25; }
    get label() { return `item ${this.v} of 25`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick25 = ({ a, b }, ...rest) => [a, b, ...rest];
const re25 = /^item\s(\d+)$/i;
if (re25.test(new Item25(1).label)) { log(work25([1, 2, 3], { mode: 'a' })); }
// chunk 26
var cfg26 = { id: 26, name: 'chunk 26', tags: ['a', 'b'], nested: { ok: true, n: 26 } };
function work26(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item26 {
    constructor(v) { this.v = v ?? 26; }
    get label() { return `item ${this.v} of 26`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick26 = ({ a, b }, ...rest) => [a, b, ...rest];
const re26 = /^item\s(\d+)$/i;
if (re26.test(new Item26(1).label)) { log(work26([1, 2, 3], { mode: 'a' })); }
// chunk 27
var cfg27 = { id: 27, name: 'chunk 27', tags: ['a', 'b'], nested: { ok: true, n: 27 } };
function work27(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item27 {
    constructor(v) { this.v = v ?? 27; }
    get label() { return `item ${this.v} of 27`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick27 = ({ a, b }, ...rest) => [a, b, ...rest];
const re27 = /^item\s(\d+)$/i;
if (re27.test(new Item27(1).label)) { log(work27([1, 2, 3], { mode: 'a' })); }
// chunk 28
var cfg28 = { id: 28, name: 'chunk 28', tags: ['a', 'b'], nested: { ok: true, n: 28 } };
function work28(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item28 {
    constructor(v) { this.v = v ?? 28; }
    get label() { return `item ${this.v} of 28`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick28 = ({ a, b }, ...rest) => [a, b, ...rest];
const re28 = /^item\s(\d+)$/i;
if (re28.test(new Item28(1).label)) { log(work28([1, 2, 3], { mode: 'a' })); }
// chunk 29
var cfg29 = { id: 29, name: 'chunk 29', tags: ['a', 'b'], nested: { ok: true, n: 29 } };
function work29(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item29 {
    constructor(v) { this.v = v ?? 29; }
    get label() { return `item ${this.v} of 29`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick29 = ({ a, b }, ...rest) => [a, b, ...rest];
const re29 = /^item\s(\d+)$/i;
if (re29.test(new Item29(1).label)) { log(work29([1, 2, 3], { mode: 'a' })); }
// chunk 30
var cfg30 = { id: 30, name: 'chunk 30', tags: ['a', 'b'], nested: { ok: true, n: 30 } };
function work30(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item30 {
    constructor(v) { this.v = v ?? 30; }
    get label() { return `item ${this.v} of 30`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick30 = ({ a, b }, ...rest) => [a, b, ...rest];
const re30 = /^item\s(\d+)$/i;
if (re30.test(new Item30(1).label)) { log(work30([1, 2, 3], { mode: 'a' })); }
// chunk 31
var cfg31 = { id: 31, name: 'chunk 31', tags: ['a', 'b'], nested: { ok: true, n: 31 } };
function work31(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item31 {
    constructor(v) { this.v = v ?? 31; }
    get label() { return `item ${this.v} of 31`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick31 = ({ a, b }, ...rest) => [a, b, ...rest];
const re31 = /^item\s(\d+)$/i;
if (re31.test(new Item31(1).label)) { log(work31([1, 2, 3], { mode: 'a' })); }
// chunk 32
var cfg32 = { id: 32, name: 'chunk 32', tags: ['a', 'b'], nested: { ok: true, n: 32 } };
function work32(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item32 {
    constructor(v) { this.v = v ?? 32; }
    get label() { return `item ${this.v} of 32`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick32 = ({ a, b }, ...rest) => [a, b, ...rest];
const re32 = /^item\s(\d+)$/i;
if (re32.test(new Item32(1).label)) { log(work32([1, 2, 3], { mode: 'a' })); }
// chunk 33
var cfg33 = { id: 33, name: 'chunk 33', tags: ['a', 'b'], nested: { ok: true, n: 33 } };
function work33(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item33 {
    constructor(v) { this.v = v ?? 33; }
    get label() { return `item ${this.v} of 33`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick33 = ({ a, b }, ...rest) => [a, b, ...rest];
const re33 = /^item\s(\d+)$/i;
if (re33.test(new Item33(1).label)) { log(work33([1, 2, 3], { mode: 'a' })); }
// chunk 34
var cfg34 = { id: 34, name: 'chunk 34', tags: ['a', 'b'], nested: { ok: true, n: 34 } };
function work34(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item34 {
    constructor(v) { this.v = v ?? 34; }
    get label() { return `item ${this.v} of 34`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick34 = ({ a, b }, ...rest) => [a, b, ...rest];
const re34 = /^item\s(\d+)$/i;
if (re34.test(new Item34(1).label)) { log(work34([1, 2, 3], { mode: 'a' })); }
// chunk 35
var cfg35 = { id: 35, name: 'chunk 35', tags: ['a', 'b'], nested: { ok: true, n: 35 } };
function work35(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item35 {
    constructor(v) { this.v = v ?? 35; }
    get label() { return `item ${this.v} of 35`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick35 = ({ a, b }, ...rest) => [a, b, ...rest];
const re35 = /^item\s(\d+)$/i;
if (re35.test(new Item35(1).label)) { log(work35([1, 2, 3], { mode: 'a' })); }
// chunk 36
var cfg36 = { id: 36, name: 'chunk 36', tags: ['a', 'b'], nested: { ok: true, n: 36 } };
function work36(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item36 {
    constructor(v) { this.v = v ?? 36; }
    get label() { return `item ${this.v} of 36`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick36 = ({ a, b }, ...rest) => [a, b, ...rest];
const re36 = /^item\s(\d+)$/i;
if (re36.test(new Item36(1).label)) { log(work36([1, 2, 3], { mode: 'a' })); }
// chunk 37
var cfg37 = { id: 37, name: 'chunk 37', tags: ['a', 'b'], nested: { ok: true, n: 37 } };
function work37(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item37 {
    constructor(v) { this.v = v ?? 37; }
    get label() { return `item ${this.v} of 37`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick37 = ({ a, b }, ...rest) => [a, b, ...rest];
const re37 = /^item\s(\d+)$/i;
if (re37.test(new Item37(1).label)) { log(work37([1, 2, 3], { mode: 'a' })); }
// chunk 38
var cfg38 = { id: 38, name: 'chunk 38', tags: ['a', 'b'], nested: { ok: true, n: 38 } };
function work38(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item38 {
    constructor(v) { this.v = v ?? 38; }
    get label() { return `item ${this.v} of 38`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick38 = ({ a, b }, ...rest) => [a, b, ...rest];
const re38 = /^item\s(\d+)$/i;
if (re38.test(new Item38(1).label)) { log(work38([1, 2, 3], { mode: 'a' })); }
// chunk 39
var cfg39 = { id: 39, name: 'chunk 39', tags: ['a', 'b'], nested: { ok: true, n: 39 } };
function work39(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item39 {
    constructor(v) { this.v = v ?? 39; }
    get label() { return `item ${this.v} of 39`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick39 = ({ a, b }, ...rest) => [a, b, ...rest];
const re39 = /^item\s(\d+)$/i;
if (re39.test(new Item39(1).label)) { log(work39([1, 2, 3], { mode: 'a' })); }
// chunk 40
var cfg40 = { id: 40, name: 'chunk 40', tags: ['a', 'b'], nested: { ok: true, n: 40 } };
function work40(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item40 {
    constructor(v) { this.v = v ?? 40; }
    get label() { return `item ${this.v} of 40`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick40 = ({ a, b }, ...rest) => [a, b, ...rest];
const re40 = /^item\s(\d+)$/i;
if (re40.test(new Item40(1).label)) { log(work40([1, 2, 3], { mode: 'a' })); }
// chunk 41
var cfg41 = { id: 41, name: 'chunk 41', tags: ['a', 'b'], nested: { ok: true, n: 41 } };
function work41(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item41 {
    constructor(v) { this.v = v ?? 41; }
    get label() { return `item ${this.v} of 41`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick41 = ({ a, b }, ...rest) => [a, b, ...rest];
const re41 = /^item\s(\d+)$/i;
if (re41.test(new Item41(1).label)) { log(work41([1, 2, 3], { mode: 'a' })); }
// chunk 42
var cfg42 = { id: 42, name: 'chunk 42', tags: ['a', 'b'], nested: { ok: true, n: 42 } };
function work42(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item42 {
    constructor(v) { this.v = v ?? 42; }
    get label() { return `item ${this.v} of 42`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick42 = ({ a, b }, ...rest) => [a, b, ...rest];
const re42 = /^item\s(\d+)$/i;
if (re42.test(new Item42(1).label)) { log(work42([1, 2, 3], { mode: 'a' })); }
// chunk 43
var cfg43 = { id: 43, name: 'chunk 43', tags: ['a', 'b'], nested: { ok: true, n: 43 } };
function work43(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item43 {
    constructor(v) { this.v = v ?? 43; }
    get label() { return `item ${this.v} of 43`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick43 = ({ a, b }, ...rest) => [a, b, ...rest];
const re43 = /^item\s(\d+)$/i;
if (re43.test(new Item43(1).label)) { log(work43([1, 2, 3], { mode: 'a' })); }
// chunk 44
var cfg44 = { id: 44, name: 'chunk 44', tags: ['a', 'b'], nested: { ok: true, n: 44 } };
function work44(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item44 {
    constructor(v) { this.v = v ?? 44; }
    get label() { return `item ${this.v} of 44`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick44 = ({ a, b }, ...rest) => [a, b, ...rest];
const re44 = /^item\s(\d+)$/i;
if (re44.test(new Item44(1).label)) { log(work44([1, 2, 3], { mode: 'a' })); }
// chunk 45
var cfg45 = { id: 45, name: 'chunk 45', tags: ['a', 'b'], nested: { ok: true, n: 45 } };
function work45(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item45 {
    constructor(v) { this.v = v ?? 45; }
    get label() { return `item ${this.v} of 45`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick45 = ({ a, b }, ...rest) => [a, b, ...rest];
const re45 = /^item\s(\d+)$/i;
if (re45.test(new Item45(1).label)) { log(work45([1, 2, 3], { mode: 'a' })); }
// chunk 46
var cfg46 = { id: 46, name: 'chunk 46', tags: ['a', 'b'], nested: { ok: true, n: 46 } };
function work46(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item46 {
    constructor(v) { this.v = v ?? 46; }
    get label() { return `item ${this.v} of 46`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick46 = ({ a, b }, ...rest) => [a, b, ...rest];
const re46 = /^item\s(\d+)$/i;
if (re46.test(new Item46(1).label)) { log(work46([1, 2, 3], { mode: 'a' })); }
// chunk 47
var cfg47 = { id: 47, name: 'chunk 47', tags: ['a', 'b'], nested: { ok: true, n: 47 } };
function work47(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item47 {
    constructor(v) { this.v = v ?? 47; }
    get label() { return `item ${this.v} of 47`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick47 = ({ a, b }, ...rest) => [a, b, ...rest];
const re47 = /^item\s(\d+)$/i;
if (re47.test(new Item47(1).label)) { log(work47([1, 2, 3], { mode: 'a' })); }
// chunk 48
var cfg48 = { id: 48, name: 'chunk 48', tags: ['a', 'b'], nested: { ok: true, n: 48 } };
function work48(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item48 {
    constructor(v) { this.v = v ?? 48; }
    get label() { return `item ${this.v} of 48`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick48 = ({ a, b }, ...rest) => [a, b, ...rest];
const re48 = /^item\s(\d+)$/i;
if (re48.test(new Item48(1).label)) { log(work48([1, 2, 3], { mode: 'a' })); }
// chunk 49
var cfg49 = { id: 49, name: 'chunk 49', tags: ['a', 'b'], nested: { ok: true, n: 49 } };
function work49(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item49 {
    constructor(v) { this.v = v ?? 49; }
    get label() { return `item ${this.v} of 49`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick49 = ({ a, b }, ...rest) => [a, b, ...rest];
const re49 = /^item\s(\d+)$/i;
if (re49.test(new Item49(1).label)) { log(work49([1, 2, 3], { mode: 'a' })); }
// chunk 50
var cfg50 = { id: 50, name: 'chunk 50', tags: ['a', 'b'], nested: { ok: true, n: 50 } };
function work50(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item50 {
    constructor(v) { this.v = v ?? 50; }
    get label() { return `item ${this.v} of 50`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick50 = ({ a, b }, ...rest) => [a, b, ...rest];
const re50 = /^item\s(\d+)$/i;
if (re50.test(new Item50(1).label)) { log(work50([1, 2, 3], { mode: 'a' })); }
// chunk 51
var cfg51 = { id: 51, name: 'chunk 51', tags: ['a', 'b'], nested: { ok: true, n: 51 } };
function work51(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item51 {
    constructor(v) { this.v = v ?? 51; }
    get label() { return `item ${this.v} of 51`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick51 = ({ a, b }, ...rest) => [a, b, ...rest];
const re51 = /^item\s(\d+)$/i;
if (re51.test(new Item51(1).label)) { log(work51([1, 2, 3], { mode: 'a' })); }
// chunk 52
var cfg52 = { id: 52, name: 'chunk 52', tags: ['a', 'b'], nested: { ok: true, n: 52 } };
function work52(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item52 {
    constructor(v) { this.v = v ?? 52; }
    get label() { return `item ${this.v} of 52`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick52 = ({ a, b }, ...rest) => [a, b, ...rest];
const re52 = /^item\s(\d+)$/i;
if (re52.test(new Item52(1).label)) { log(work52([1, 2, 3], { mode: 'a' })); }
// chunk 53
var cfg53 = { id: 53, name: 'chunk 53', tags: ['a', 'b'], nested: { ok: true, n: 53 } };
function work53(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item53 {
    constructor(v) { this.v = v ?? 53; }
    get label() { return `item ${this.v} of 53`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick53 = ({ a, b }, ...rest) => [a, b, ...rest];
const re53 = /^item\s(\d+)$/i;
if (re53.test(new Item53(1).label)) { log(work53([1, 2, 3], { mode: 'a' })); }
// chunk 54
var cfg54 = { id: 54, name: 'chunk 54', tags: ['a', 'b'], nested: { ok: true, n: 54 } };
function work54(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item54 {
    constructor(v) { this.v = v ?? 54; }
    get label() { return `item ${this.v} of 54`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick54 = ({ a, b }, ...rest) => [a, b, ...rest];
const re54 = /^item\s(\d+)$/i;
if (re54.test(new Item54(1).label)) { log(work54([1, 2, 3], { mode: 'a' })); }
// chunk 55
var cfg55 = { id: 55, name: 'chunk 55', tags: ['a', 'b'], nested: { ok: true, n: 55 } };
function work55(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item55 {
    constructor(v) { this.v = v ?? 55; }
    get label() { return `item ${this.v} of 55`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick55 = ({ a, b }, ...rest) => [a, b, ...rest];
const re55 = /^item\s(\d+)$/i;
if (re55.test(new Item55(1).label)) { log(work55([1, 2, 3], { mode: 'a' })); }
// chunk 56
var cfg56 = { id: 56, name: 'chunk 56', tags: ['a', 'b'], nested: { ok: true, n: 56 } };
function work56(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item56 {
    constructor(v) { this.v = v ?? 56; }
    get label() { return `item ${this.v} of 56`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick56 = ({ a, b }, ...rest) => [a, b, ...rest];
const re56 = /^item\s(\d+)$/i;
if (re56.test(new Item56(1).label)) { log(work56([1, 2, 3], { mode: 'a' })); }
// chunk 57
var cfg57 = { id: 57, name: 'chunk 57', tags: ['a', 'b'], nested: { ok: true, n: 57 } };
function work57(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item57 {
    constructor(v) { this.v = v ?? 57; }
    get label() { return `item ${this.v} of 57`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick57 = ({ a, b }, ...rest) => [a, b, ...rest];
const re57 = /^item\s(\d+)$/i;
if (re57.test(new Item57(1).label)) { log(work57([1, 2, 3], { mode: 'a' })); }
// chunk 58
var cfg58 = { id: 58, name: 'chunk 58', tags: ['a', 'b'], nested: { ok: true, n: 58 } };
function work58(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item58 {
    constructor(v) { this.v = v ?? 58; }
    get label() { return `item ${this.v} of 58`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick58 = ({ a, b }, ...rest) => [a, b, ...rest];
const re58 = /^item\s(\d+)$/i;
if (re58.test(new Item58(1).label)) { log(work58([1, 2, 3], { mode: 'a' })); }
// chunk 59
var cfg59 = { id: 59, name: 'chunk 59', tags: ['a', 'b'], nested: { ok: true, n: 59 } };
function work59(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item59 {
    constructor(v) { this.v = v ?? 59; }
    get label() { return `item ${this.v} of 59`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick59 = ({ a, b }, ...rest) => [a, b, ...rest];
const re59 = /^item\s(\d+)$/i;
if (re59.test(new Item59(1).label)) { log(work59([1, 2, 3], { mode: 'a' })); }
// chunk 60
var cfg60 = { id: 60, name: 'chunk 60', tags: ['a', 'b'], nested: { ok: true, n: 60 } };
function work60(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item60 {
    constructor(v) { this.v = v ?? 60; }
    get label() { return `item ${this.v} of 60`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick60 = ({ a, b }, ...rest) => [a, b, ...rest];
const re60 = /^item\s(\d+)$/i;
if (re60.test(new Item60(1).label)) { log(work60([1, 2, 3], { mode: 'a' })); }
// chunk 61
var cfg61 = { id: 61, name: 'chunk 61', tags: ['a', 'b'], nested: { ok: true, n: 61 } };
function work61(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item61 {
    constructor(v) { this.v = v ?? 61; }
    get label() { return `item ${this.v} of 61`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick61 = ({ a, b }, ...rest) => [a, b, ...rest];
const re61 = /^item\s(\d+)$/i;
if (re61.test(new Item61(1).label)) { log(work61([1, 2, 3], { mode: 'a' })); }
// chunk 62
var cfg62 = { id: 62, name: 'chunk 62', tags: ['a', 'b'], nested: { ok: true, n: 62 } };
function work62(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item62 {
    constructor(v) { this.v = v ?? 62; }
    get label() { return `item ${this.v} of 62`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick62 = ({ a, b }, ...rest) => [a, b, ...rest];
const re62 = /^item\s(\d+)$/i;
if (re62.test(new Item62(1).label)) { log(work62([1, 2, 3], { mode: 'a' })); }
// chunk 63
var cfg63 = { id: 63, name: 'chunk 63', tags: ['a', 'b'], nested: { ok: true, n: 63 } };
function work63(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item63 {
    constructor(v) { this.v = v ?? 63; }
    get label() { return `item ${this.v} of 63`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick63 = ({ a, b }, ...rest) => [a, b, ...rest];
const re63 = /^item\s(\d+)$/i;
if (re63.test(new Item63(1).label)) { log(work63([1, 2, 3], { mode: 'a' })); }
// chunk 64
var cfg64 = { id: 64, name: 'chunk 64', tags: ['a', 'b'], nested: { ok: true, n: 64 } };
function work64(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item64 {
    constructor(v) { this.v = v ?? 64; }
    get label() { return `item ${this.v} of 64`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick64 = ({ a, b }, ...rest) => [a, b, ...rest];
const re64 = /^item\s(\d+)$/i;
if (re64.test(new Item64(1).label)) { log(work64([1, 2, 3], { mode: 'a' })); }
// chunk 65
var cfg65 = { id: 65, name: 'chunk 65', tags: ['a', 'b'], nested: { ok: true, n: 65 } };
function work65(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item65 {
    constructor(v) { this.v = v ?? 65; }
    get label() { return `item ${this.v} of 65`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick65 = ({ a, b }, ...rest) => [a, b, ...rest];
const re65 = /^item\s(\d+)$/i;
if (re65.test(new Item65(1).label)) { log(work65([1, 2, 3], { mode: 'a' })); }
// chunk 66
var cfg66 = { id: 66, name: 'chunk 66', tags: ['a', 'b'], nested: { ok: true, n: 66 } };
function work66(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item66 {
    constructor(v) { this.v = v ?? 66; }
    get label() { return `item ${this.v} of 66`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick66 = ({ a, b }, ...rest) => [a, b, ...rest];
const re66 = /^item\s(\d+)$/i;
if (re66.test(new Item66(1).label)) { log(work66([1, 2, 3], { mode: 'a' })); }
// chunk 67
var cfg67 = { id: 67, name: 'chunk 67', tags: ['a', 'b'], nested: { ok: true, n: 67 } };
function work67(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item67 {
    constructor(v) { this.v = v ?? 67; }
    get label() { return `item ${this.v} of 67`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick67 = ({ a, b }, ...rest) => [a, b, ...rest];
const re67 = /^item\s(\d+)$/i;
if (re67.test(new Item67(1).label)) { log(work67([1, 2, 3], { mode: 'a' })); }
// chunk 68
var cfg68 = { id: 68, name: 'chunk 68', tags: ['a', 'b'], nested: { ok: true, n: 68 } };
function work68(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item68 {
    constructor(v) { this.v = v ?? 68; }
    get label() { return `item ${this.v} of 68`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick68 = ({ a, b }, ...rest) => [a, b, ...rest];
const re68 = /^item\s(\d+)$/i;
if (re68.test(new Item68(1).label)) { log(work68([1, 2, 3], { mode: 'a' })); }
// chunk 69
var cfg69 = { id: 69, name: 'chunk 69', tags: ['a', 'b'], nested: { ok: true, n: 69 } };
function work69(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item69 {
    constructor(v) { this.v = v ?? 69; }
    get label() { return `item ${this.v} of 69`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick69 = ({ a, b }, ...rest) => [a, b, ...rest];
const re69 = /^item\s(\d+)$/i;
if (re69.test(new Item69(1).label)) { log(work69([1, 2, 3], { mode: 'a' })); }
// chunk 70
var cfg70 = { id: 70, name: 'chunk 70', tags: ['a', 'b'], nested: { ok: true, n: 70 } };
function work70(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item70 {
    constructor(v) { this.v = v ?? 70; }
    get label() { return `item ${this.v} of 70`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick70 = ({ a, b }, ...rest) => [a, b, ...rest];
const re70 = /^item\s(\d+)$/i;
if (re70.test(new Item70(1).label)) { log(work70([1, 2, 3], { mode: 'a' })); }
// chunk 71
var cfg71 = { id: 71, name: 'chunk 71', tags: ['a', 'b'], nested: { ok: true, n: 71 } };
function work71(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item71 {
    constructor(v) { this.v = v ?? 71; }
    get label() { return `item ${this.v} of 71`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick71 = ({ a, b }, ...rest) => [a, b, ...rest];
const re71 = /^item\s(\d+)$/i;
if (re71.test(new Item71(1).label)) { log(work71([1, 2, 3], { mode: 'a' })); }
// chunk 72
var cfg72 = { id: 72, name: 'chunk 72', tags: ['a', 'b'], nested: { ok: true, n: 72 } };
function work72(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item72 {
    constructor(v) { this.v = v ?? 72; }
    get label() { return `item ${this.v} of 72`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick72 = ({ a, b }, ...rest) => [a, b, ...rest];
const re72 = /^item\s(\d+)$/i;
if (re72.test(new Item72(1).label)) { log(work72([1, 2, 3], { mode: 'a' })); }
// chunk 73
var cfg73 = { id: 73, name: 'chunk 73', tags: ['a', 'b'], nested: { ok: true, n: 73 } };
function work73(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item73 {
    constructor(v) { this.v = v ?? 73; }
    get label() { return `item ${this.v} of 73`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick73 = ({ a, b }, ...rest) => [a, b, ...rest];
const re73 = /^item\s(\d+)$/i;
if (re73.test(new Item73(1).label)) { log(work73([1, 2, 3], { mode: 'a' })); }
// chunk 74
var cfg74 = { id: 74, name: 'chunk 74', tags: ['a', 'b'], nested: { ok: true, n: 74 } };
function work74(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item74 {
    constructor(v) { this.v = v ?? 74; }
    get label() { return `item ${this.v} of 74`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick74 = ({ a, b }, ...rest) => [a, b, ...rest];
const re74 = /^item\s(\d+)$/i;
if (re74.test(new Item74(1).label)) { log(work74([1, 2, 3], { mode: 'a' })); }
// chunk 75
var cfg75 = { id: 75, name: 'chunk 75', tags: ['a', 'b'], nested: { ok: true, n: 75 } };
function work75(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item75 {
    constructor(v) { this.v = v ?? 75; }
    get label() { return `item ${this.v} of 75`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick75 = ({ a, b }, ...rest) => [a, b, ...rest];
const re75 = /^item\s(\d+)$/i;
if (re75.test(new Item75(1).label)) { log(work75([1, 2, 3], { mode: 'a' })); }
// chunk 76
var cfg76 = { id: 76, name: 'chunk 76', tags: ['a', 'b'], nested: { ok: true, n: 76 } };
function work76(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item76 {
    constructor(v) { this.v = v ?? 76; }
    get label() { return `item ${this.v} of 76`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick76 = ({ a, b }, ...rest) => [a, b, ...rest];
const re76 = /^item\s(\d+)$/i;
if (re76.test(new Item76(1).label)) { log(work76([1, 2, 3], { mode: 'a' })); }
// chunk 77
var cfg77 = { id: 77, name: 'chunk 77', tags: ['a', 'b'], nested: { ok: true, n: 77 } };
function work77(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item77 {
    constructor(v) { this.v = v ?? 77; }
    get label() { return `item ${this.v} of 77`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick77 = ({ a, b }, ...rest) => [a, b, ...rest];
const re77 = /^item\s(\d+)$/i;
if (re77.test(new Item77(1).label)) { log(work77([1, 2, 3], { mode: 'a' })); }
// chunk 78
var cfg78 = { id: 78, name: 'chunk 78', tags: ['a', 'b'], nested: { ok: true, n: 78 } };
function work78(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item78 {
    constructor(v) { this.v = v ?? 78; }
    get label() { return `item ${this.v} of 78`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick78 = ({ a, b }, ...rest) => [a, b, ...rest];
const re78 = /^item\s(\d+)$/i;
if (re78.test(new Item78(1).label)) { log(work78([1, 2, 3], { mode: 'a' })); }
// chunk 79
var cfg79 = { id: 79, name: 'chunk 79', tags: ['a', 'b'], nested: { ok: true, n: 79 } };
function work79(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item79 {
    constructor(v) { this.v = v ?? 79; }
    get label() { return `item ${this.v} of 79`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick79 = ({ a, b }, ...rest) => [a, b, ...rest];
const re79 = /^item\s(\d+)$/i;
if (re79.test(new Item79(1).label)) { log(work79([1, 2, 3], { mode: 'a' })); }
// chunk 80
var cfg80 = { id: 80, name: 'chunk 80', tags: ['a', 'b'], nested: { ok: true, n: 80 } };
function work80(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item80 {
    constructor(v) { this.v = v ?? 80; }
    get label() { return `item ${this.v} of 80`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick80 = ({ a, b }, ...rest) => [a, b, ...rest];
const re80 = /^item\s(\d+)$/i;
if (re80.test(new Item80(1).label)) { log(work80([1, 2, 3], { mode: 'a' })); }
// chunk 81
var cfg81 = { id: 81, name: 'chunk 81', tags: ['a', 'b'], nested: { ok: true, n: 81 } };
function work81(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item81 {
    constructor(v) { this.v = v ?? 81; }
    get label() { return `item ${this.v} of 81`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick81 = ({ a, b }, ...rest) => [a, b, ...rest];
const re81 = /^item\s(\d+)$/i;
if (re81.test(new Item81(1).label)) { log(work81([1, 2, 3], { mode: 'a' })); }
// chunk 82
var cfg82 = { id: 82, name: 'chunk 82', tags: ['a', 'b'], nested: { ok: true, n: 82 } };
function work82(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item82 {
    constructor(v) { this.v = v ?? 82; }
    get label() { return `item ${this.v} of 82`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick82 = ({ a, b }, ...rest) => [a, b, ...rest];
const re82 = /^item\s(\d+)$/i;
if (re82.test(new Item82(1).label)) { log(work82([1, 2, 3], { mode: 'a' })); }
// chunk 83
var cfg83 = { id: 83, name: 'chunk 83', tags: ['a', 'b'], nested: { ok: true, n: 83 } };
function work83(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item83 {
    constructor(v) { this.v = v ?? 83; }
    get label() { return `item ${this.v} of 83`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick83 = ({ a, b }, ...rest) => [a, b, ...rest];
const re83 = /^item\s(\d+)$/i;
if (re83.test(new Item83(1).label)) { log(work83([1, 2, 3], { mode: 'a' })); }
// chunk 84
var cfg84 = { id: 84, name: 'chunk 84', tags: ['a', 'b'], nested: { ok: true, n: 84 } };
function work84(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item84 {
    constructor(v) { this.v = v ?? 84; }
    get label() { return `item ${this.v} of 84`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick84 = ({ a, b }, ...rest) => [a, b, ...rest];
const re84 = /^item\s(\d+)$/i;
if (re84.test(new Item84(1).label)) { log(work84([1, 2, 3], { mode: 'a' })); }
// chunk 85
var cfg85 = { id: 85, name: 'chunk 85', tags: ['a', 'b'], nested: { ok: true, n: 85 } };
function work85(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item85 {
    constructor(v) { this.v = v ?? 85; }
    get label() { return `item ${this.v} of 85`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick85 = ({ a, b }, ...rest) => [a, b, ...rest];
const re85 = /^item\s(\d+)$/i;
if (re85.test(new Item85(1).label)) { log(work85([1, 2, 3], { mode: 'a' })); }
// chunk 86
var cfg86 = { id: 86, name: 'chunk 86', tags: ['a', 'b'], nested: { ok: true, n: 86 } };
function work86(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item86 {
    constructor(v) { this.v = v ?? 86; }
    get label() { return `item ${this.v} of 86`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick86 = ({ a, b }, ...rest) => [a, b, ...rest];
const re86 = /^item\s(\d+)$/i;
if (re86.test(new Item86(1).label)) { log(work86([1, 2, 3], { mode: 'a' })); }
// chunk 87
var cfg87 = { id: 87, name: 'chunk 87', tags: ['a', 'b'], nested: { ok: true, n: 87 } };
function work87(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item87 {
    constructor(v) { this.v = v ?? 87; }
    get label() { return `item ${this.v} of 87`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick87 = ({ a, b }, ...rest) => [a, b, ...rest];
const re87 = /^item\s(\d+)$/i;
if (re87.test(new Item87(1).label)) { log(work87([1, 2, 3], { mode: 'a' })); }
// chunk 88
var cfg88 = { id: 88, name: 'chunk 88', tags: ['a', 'b'], nested: { ok: true, n: 88 } };
function work88(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item88 {
    constructor(v) { this.v = v ?? 88; }
    get label() { return `item ${this.v} of 88`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick88 = ({ a, b }, ...rest) => [a, b, ...rest];
const re88 = /^item\s(\d+)$/i;
if (re88.test(new Item88(1).label)) { log(work88([1, 2, 3], { mode: 'a' })); }
// chunk 89
var cfg89 = { id: 89, name: 'chunk 89', tags: ['a', 'b'], nested: { ok: true, n: 89 } };
function work89(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item89 {
    constructor(v) { this.v = v ?? 89; }
    get label() { return `item ${this.v} of 89`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick89 = ({ a, b }, ...rest) => [a, b, ...rest];
const re89 = /^item\s(\d+)$/i;
if (re89.test(new Item89(1).label)) { log(work89([1, 2, 3], { mode: 'a' })); }
// chunk 90
var cfg90 = { id: 90, name: 'chunk 90', tags: ['a', 'b'], nested: { ok: true, n: 90 } };
function work90(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item90 {
    constructor(v) { this.v = v ?? 90; }
    get label() { return `item ${this.v} of 90`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick90 = ({ a, b }, ...rest) => [a, b, ...rest];
const re90 = /^item\s(\d+)$/i;
if (re90.test(new Item90(1).label)) { log(work90([1, 2, 3], { mode: 'a' })); }
// chunk 91
var cfg91 = { id: 91, name: 'chunk 91', tags: ['a', 'b'], nested: { ok: true, n: 91 } };
function work91(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item91 {
    constructor(v) { this.v = v ?? 91; }
    get label() { return `item ${this.v} of 91`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick91 = ({ a, b }, ...rest) => [a, b, ...rest];
const re91 = /^item\s(\d+)$/i;
if (re91.test(new Item91(1).label)) { log(work91([1, 2, 3], { mode: 'a' })); }
// chunk 92
var cfg92 = { id: 92, name: 'chunk 92', tags: ['a', 'b'], nested: { ok: true, n: 92 } };
function work92(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item92 {
    constructor(v) { this.v = v ?? 92; }
    get label() { return `item ${this.v} of 92`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick92 = ({ a, b }, ...rest) => [a, b, ...rest];
const re92 = /^item\s(\d+)$/i;
if (re92.test(new Item92(1).label)) { log(work92([1, 2, 3], { mode: 'a' })); }
// chunk 93
var cfg93 = { id: 93, name: 'chunk 93', tags: ['a', 'b'], nested: { ok: true, n: 93 } };
function work93(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item93 {
    constructor(v) { this.v = v ?? 93; }
    get label() { return `item ${this.v} of 93`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick93 = ({ a, b }, ...rest) => [a, b, ...rest];
const re93 = /^item\s(\d+)$/i;
if (re93.test(new Item93(1).label)) { log(work93([1, 2, 3], { mode: 'a' })); }
// chunk 94
var cfg94 = { id: 94, name: 'chunk 94', tags: ['a', 'b'], nested: { ok: true, n: 94 } };
function work94(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item94 {
    constructor(v) { this.v = v ?? 94; }
    get label() { return `item ${this.v} of 94`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick94 = ({ a, b }, ...rest) => [a, b, ...rest];
const re94 = /^item\s(\d+)$/i;
if (re94.test(new Item94(1).label)) { log(work94([1, 2, 3], { mode: 'a' })); }
// chunk 95
var cfg95 = { id: 95, name: 'chunk 95', tags: ['a', 'b'], nested: { ok: true, n: 95 } };
function work95(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item95 {
    constructor(v) { this.v = v ?? 95; }
    get label() { return `item ${this.v} of 95`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick95 = ({ a, b }, ...rest) => [a, b, ...rest];
const re95 = /^item\s(\d+)$/i;
if (re95.test(new Item95(1).label)) { log(work95([1, 2, 3], { mode: 'a' })); }
// chunk 96
var cfg96 = { id: 96, name: 'chunk 96', tags: ['a', 'b'], nested: { ok: true, n: 96 } };
function work96(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item96 {
    constructor(v) { this.v = v ?? 96; }
    get label() { return `item ${this.v} of 96`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick96 = ({ a, b }, ...rest) => [a, b, ...rest];
const re96 = /^item\s(\d+)$/i;
if (re96.test(new Item96(1).label)) { log(work96([1, 2, 3], { mode: 'a' })); }
// chunk 97
var cfg97 = { id: 97, name: 'chunk 97', tags: ['a', 'b'], nested: { ok: true, n: 97 } };
function work97(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item97 {
    constructor(v) { this.v = v ?? 97; }
    get label() { return `item ${this.v} of 97`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick97 = ({ a, b }, ...rest) => [a, b, ...rest];
const re97 = /^item\s(\d+)$/i;
if (re97.test(new Item97(1).label)) { log(work97([1, 2, 3], { mode: 'a' })); }
// chunk 98
var cfg98 = { id: 98, name: 'chunk 98', tags: ['a', 'b'], nested: { ok: true, n: 98 } };
function work98(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item98 {
    constructor(v) { this.v = v ?? 98; }
    get label() { return `item ${this.v} of 98`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick98 = ({ a, b }, ...rest) => [a, b, ...rest];
const re98 = /^item\s(\d+)$/i;
if (re98.test(new Item98(1).label)) { log(work98([1, 2, 3], { mode: 'a' })); }
// chunk 99
var cfg99 = { id: 99, name: 'chunk 99', tags: ['a', 'b'], nested: { ok: true, n: 99 } };
function work99(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item99 {
    constructor(v) { this.v = v ?? 99; }
    get label() { return `item ${this.v} of 99`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick99 = ({ a, b }, ...rest) => [a, b, ...rest];
const re99 = /^item\s(\d+)$/i;
if (re99.test(new Item99(1).label)) { log(work99([1, 2, 3], { mode: 'a' })); }
// chunk 100
var cfg100 = { id: 100, name: 'chunk 100', tags: ['a', 'b'], nested: { ok: true, n: 100 } };
function work100(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item100 {
    constructor(v) { this.v = v ?? 100; }
    get label() { return `item ${this.v} of 100`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick100 = ({ a, b }, ...rest) => [a, b, ...rest];
const re100 = /^item\s(\d+)$/i;
if (re100.test(new Item100(1).label)) { log(work100([1, 2, 3], { mode: 'a' })); }
// chunk 101
var cfg101 = { id: 101, name: 'chunk 101', tags: ['a', 'b'], nested: { ok: true, n: 101 } };
function work101(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item101 {
    constructor(v) { this.v = v ?? 101; }
    get label() { return `item ${this.v} of 101`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick101 = ({ a, b }, ...rest) => [a, b, ...rest];
const re101 = /^item\s(\d+)$/i;
if (re101.test(new Item101(1).label)) { log(work101([1, 2, 3], { mode: 'a' })); }
// chunk 102
var cfg102 = { id: 102, name: 'chunk 102', tags: ['a', 'b'], nested: { ok: true, n: 102 } };
function work102(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item102 {
    constructor(v) { this.v = v ?? 102; }
    get label() { return `item ${this.v} of 102`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick102 = ({ a, b }, ...rest) => [a, b, ...rest];
const re102 = /^item\s(\d+)$/i;
if (re102.test(new Item102(1).label)) { log(work102([1, 2, 3], { mode: 'a' })); }
// chunk 103
var cfg103 = { id: 103, name: 'chunk 103', tags: ['a', 'b'], nested: { ok: true, n: 103 } };
function work103(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item103 {
    constructor(v) { this.v = v ?? 103; }
    get label() { return `item ${this.v} of 103`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick103 = ({ a, b }, ...rest) => [a, b, ...rest];
const re103 = /^item\s(\d+)$/i;
if (re103.test(new Item103(1).label)) { log(work103([1, 2, 3], { mode: 'a' })); }
// chunk 104
var cfg104 = { id: 104, name: 'chunk 104', tags: ['a', 'b'], nested: { ok: true, n: 104 } };
function work104(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item104 {
    constructor(v) { this.v = v ?? 104; }
    get label() { return `item ${this.v} of 104`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick104 = ({ a, b }, ...rest) => [a, b, ...rest];
const re104 = /^item\s(\d+)$/i;
if (re104.test(new Item104(1).label)) { log(work104([1, 2, 3], { mode: 'a' })); }
// chunk 105
var cfg105 = { id: 105, name: 'chunk 105', tags: ['a', 'b'], nested: { ok: true, n: 105 } };
function work105(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item105 {
    constructor(v) { this.v = v ?? 105; }
    get label() { return `item ${this.v} of 105`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick105 = ({ a, b }, ...rest) => [a, b, ...rest];
const re105 = /^item\s(\d+)$/i;
if (re105.test(new Item105(1).label)) { log(work105([1, 2, 3], { mode: 'a' })); }
// chunk 106
var cfg106 = { id: 106, name: 'chunk 106', tags: ['a', 'b'], nested: { ok: true, n: 106 } };
function work106(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item106 {
    constructor(v) { this.v = v ?? 106; }
    get label() { return `item ${this.v} of 106`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick106 = ({ a, b }, ...rest) => [a, b, ...rest];
const re106 = /^item\s(\d+)$/i;
if (re106.test(new Item106(1).label)) { log(work106([1, 2, 3], { mode: 'a' })); }
// chunk 107
var cfg107 = { id: 107, name: 'chunk 107', tags: ['a', 'b'], nested: { ok: true, n: 107 } };
function work107(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item107 {
    constructor(v) { this.v = v ?? 107; }
    get label() { return `item ${this.v} of 107`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick107 = ({ a, b }, ...rest) => [a, b, ...rest];
const re107 = /^item\s(\d+)$/i;
if (re107.test(new Item107(1).label)) { log(work107([1, 2, 3], { mode: 'a' })); }
// chunk 108
var cfg108 = { id: 108, name: 'chunk 108', tags: ['a', 'b'], nested: { ok: true, n: 108 } };
function work108(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item108 {
    constructor(v) { this.v = v ?? 108; }
    get label() { return `item ${this.v} of 108`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick108 = ({ a, b }, ...rest) => [a, b, ...rest];
const re108 = /^item\s(\d+)$/i;
if (re108.test(new Item108(1).label)) { log(work108([1, 2, 3], { mode: 'a' })); }
// chunk 109
var cfg109 = { id: 109, name: 'chunk 109', tags: ['a', 'b'], nested: { ok: true, n: 109 } };
function work109(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item109 {
    constructor(v) { this.v = v ?? 109; }
    get label() { return `item ${this.v} of 109`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick109 = ({ a, b }, ...rest) => [a, b, ...rest];
const re109 = /^item\s(\d+)$/i;
if (re109.test(new Item109(1).label)) { log(work109([1, 2, 3], { mode: 'a' })); }
// chunk 110
var cfg110 = { id: 110, name: 'chunk 110', tags: ['a', 'b'], nested: { ok: true, n: 110 } };
function work110(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item110 {
    constructor(v) { this.v = v ?? 110; }
    get label() { return `item ${this.v} of 110`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick110 = ({ a, b }, ...rest) => [a, b, ...rest];
const re110 = /^item\s(\d+)$/i;
if (re110.test(new Item110(1).label)) { log(work110([1, 2, 3], { mode: 'a' })); }
// chunk 111
var cfg111 = { id: 111, name: 'chunk 111', tags: ['a', 'b'], nested: { ok: true, n: 111 } };
function work111(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item111 {
    constructor(v) { this.v = v ?? 111; }
    get label() { return `item ${this.v} of 111`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick111 = ({ a, b }, ...rest) => [a, b, ...rest];
const re111 = /^item\s(\d+)$/i;
if (re111.test(new Item111(1).label)) { log(work111([1, 2, 3], { mode: 'a' })); }
// chunk 112
var cfg112 = { id: 112, name: 'chunk 112', tags: ['a', 'b'], nested: { ok: true, n: 112 } };
function work112(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item112 {
    constructor(v) { this.v = v ?? 112; }
    get label() { return `item ${this.v} of 112`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick112 = ({ a, b }, ...rest) => [a, b, ...rest];
const re112 = /^item\s(\d+)$/i;
if (re112.test(new Item112(1).label)) { log(work112([1, 2, 3], { mode: 'a' })); }
// chunk 113
var cfg113 = { id: 113, name: 'chunk 113', tags: ['a', 'b'], nested: { ok: true, n: 113 } };
function work113(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item113 {
    constructor(v) { this.v = v ?? 113; }
    get label() { return `item ${this.v} of 113`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick113 = ({ a, b }, ...rest) => [a, b, ...rest];
const re113 = /^item\s(\d+)$/i;
if (re113.test(new Item113(1).label)) { log(work113([1, 2, 3], { mode: 'a' })); }
// chunk 114
var cfg114 = { id: 114, name: 'chunk 114', tags: ['a', 'b'], nested: { ok: true, n: 114 } };
function work114(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item114 {
    constructor(v) { this.v = v ?? 114; }
    get label() { return `item ${this.v} of 114`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick114 = ({ a, b }, ...rest) => [a, b, ...rest];
const re114 = /^item\s(\d+)$/i;
if (re114.test(new Item114(1).label)) { log(work114([1, 2, 3], { mode: 'a' })); }
// chunk 115
var cfg115 = { id: 115, name: 'chunk 115', tags: ['a', 'b'], nested: { ok: true, n: 115 } };
function work115(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item115 {
    constructor(v) { this.v = v ?? 115; }
    get label() { return `item ${this.v} of 115`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick115 = ({ a, b }, ...rest) => [a, b, ...rest];
const re115 = /^item\s(\d+)$/i;
if (re115.test(new Item115(1).label)) { log(work115([1, 2, 3], { mode: 'a' })); }
// chunk 116
var cfg116 = { id: 116, name: 'chunk 116', tags: ['a', 'b'], nested: { ok: true, n: 116 } };
function work116(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item116 {
    constructor(v) { this.v = v ?? 116; }
    get label() { return `item ${this.v} of 116`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick116 = ({ a, b }, ...rest) => [a, b, ...rest];
const re116 = /^item\s(\d+)$/i;
if (re116.test(new Item116(1).label)) { log(work116([1, 2, 3], { mode: 'a' })); }
// chunk 117
var cfg117 = { id: 117, name: 'chunk 117', tags: ['a', 'b'], nested: { ok: true, n: 117 } };
function work117(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item117 {
    constructor(v) { this.v = v ?? 117; }
    get label() { return `item ${this.v} of 117`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick117 = ({ a, b }, ...rest) => [a, b, ...rest];
const re117 = /^item\s(\d+)$/i;
if (re117.test(new Item117(1).label)) { log(work117([1, 2, 3], { mode: 'a' })); }
// chunk 118
var cfg118 = { id: 118, name: 'chunk 118', tags: ['a', 'b'], nested: { ok: true, n: 118 } };
function work118(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item118 {
    constructor(v) { this.v = v ?? 118; }
    get label() { return `item ${this.v} of 118`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick118 = ({ a, b }, ...rest) => [a, b, ...rest];
const re118 = /^item\s(\d+)$/i;
if (re118.test(new Item118(1).label)) { log(work118([1, 2, 3], { mode: 'a' })); }
// chunk 119
var cfg119 = { id: 119, name: 'chunk 119', tags: ['a', 'b'], nested: { ok: true, n: 119 } };
function work119(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item119 {
    constructor(v) { this.v = v ?? 119; }
    get label() { return `item ${this.v} of 119`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick119 = ({ a, b }, ...rest) => [a, b, ...rest];
const re119 = /^item\s(\d+)$/i;
if (re119.test(new Item119(1).label)) { log(work119([1, 2, 3], { mode: 'a' })); }
// chunk 120
var cfg120 = { id: 120, name: 'chunk 120', tags: ['a', 'b'], nested: { ok: true, n: 120 } };
function work120(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item120 {
    constructor(v) { this.v = v ?? 120; }
    get label() { return `item ${this.v} of 120`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick120 = ({ a, b }, ...rest) => [a, b, ...rest];
const re120 = /^item\s(\d+)$/i;
if (re120.test(new Item120(1).label)) { log(work120([1, 2, 3], { mode: 'a' })); }
// chunk 121
var cfg121 = { id: 121, name: 'chunk 121', tags: ['a', 'b'], nested: { ok: true, n: 121 } };
function work121(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item121 {
    constructor(v) { this.v = v ?? 121; }
    get label() { return `item ${this.v} of 121`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick121 = ({ a, b }, ...rest) => [a, b, ...rest];
const re121 = /^item\s(\d+)$/i;
if (re121.test(new Item121(1).label)) { log(work121([1, 2, 3], { mode: 'a' })); }
// chunk 122
var cfg122 = { id: 122, name: 'chunk 122', tags: ['a', 'b'], nested: { ok: true, n: 122 } };
function work122(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item122 {
    constructor(v) { this.v = v ?? 122; }
    get label() { return `item ${this.v} of 122`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick122 = ({ a, b }, ...rest) => [a, b, ...rest];
const re122 = /^item\s(\d+)$/i;
if (re122.test(new Item122(1).label)) { log(work122([1, 2, 3], { mode: 'a' })); }
// chunk 123
var cfg123 = { id: 123, name: 'chunk 123', tags: ['a', 'b'], nested: { ok: true, n: 123 } };
function work123(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item123 {
    constructor(v) { this.v = v ?? 123; }
    get label() { return `item ${this.v} of 123`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick123 = ({ a, b }, ...rest) => [a, b, ...rest];
const re123 = /^item\s(\d+)$/i;
if (re123.test(new Item123(1).label)) { log(work123([1, 2, 3], { mode: 'a' })); }
// chunk 124
var cfg124 = { id: 124, name: 'chunk 124', tags: ['a', 'b'], nested: { ok: true, n: 124 } };
function work124(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item124 {
    constructor(v) { this.v = v ?? 124; }
    get label() { return `item ${this.v} of 124`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick124 = ({ a, b }, ...rest) => [a, b, ...rest];
const re124 = /^item\s(\d+)$/i;
if (re124.test(new Item124(1).label)) { log(work124([1, 2, 3], { mode: 'a' })); }
// chunk 125
var cfg125 = { id: 125, name: 'chunk 125', tags: ['a', 'b'], nested: { ok: true, n: 125 } };
function work125(items, options) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        if (items[i] % 2 === 0) { total += items[i]; } else { total -= 1; }
    }
    switch (options && options.mode) {
        case 'a': total *= 2; break;
        case 'b': total /= 2; break;
        default: total = total || 0;
    }
    return total;
}
class Item125 {
    constructor(v) { this.v = v ?? 125; }
    get label() { return `item ${this.v} of 125`; }
    async load() { const r = await Promise.resolve(this.v); return r?.toString(); }
}
const pick125 = ({ a, b }, ...rest) => [a, b, ...rest];
const re125 = /^item\s(\d+)$/i;
if (re125.test(new Item125(1).label)) { log(work125([1, 2, 3], { mode: 'a' })); }
