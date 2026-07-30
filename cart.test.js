const { calculateTotal, appyDiscount } = require("./cart");

test("calculateTotal([10, 20, 30]) debe devolver 60", () => {
    expect(calculateTotal([10, 20, 30])).toBe(60);
});

test("calculateTotal([5, 5]) debe devolver 10", () => {
    expect(calculateTotal([5, 5])).toBe(10);
});

test("appyDiscount(100, 10) debe devolver 90", () => {
    expect(appyDiscount(100, 10)).toBe(90);
});

test("appyDiscount(200, 50) debe devolver 100", () => {
    expect(appyDiscount(200, 50)).toBe(100);
});

test("calculateTotal([]) debe devolver 0", () => {
    expect(calculateTotal([])).toBe(0);
});

test("applyDiscount(100, 0) debe devolver 100", () => {
    expect(appyDiscount(100, 0)).toBe(100);
});

test("applyDiscount(100, 100) debe devolver 0", () => {
    expect(appyDiscount(100, 100)).toBe(0);
});