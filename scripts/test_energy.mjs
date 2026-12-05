import assert from "node:assert/strict";
import { test } from "node:test";
import { compressedAirLeakCost, energyKwh, peakDemand, shiftEnergy } from "../src/lib/energy.ts";

test("average real power multiplied by duration gives energy in kWh", () => {
  assert.equal(energyKwh(20, 8), 160);
  assert.equal(energyKwh(2.5, 0.5), 1.25);
  assert.equal(energyKwh(20, 0), 0);
  assert.equal(energyKwh(0, 8), 0);
});

test("invalid, negative and unrepresentable readings give no estimate", () => {
  for (const [power, hours] of [[-1, 8], [5, -2], [NaN, 1], [1, Infinity], [1e300, 1e300]]) {
    assert.equal(energyKwh(power, hours), null);
  }
});

test("shift energy uses the register difference and optional production count", () => {
  assert.deepEqual(shiftEnergy(1000, 1160, 8, 80), { kwh: 160, kw: 20, perUnit: 2 });
  assert.deepEqual(shiftEnergy(1000, 1000, 8), { kwh: 0, kw: 0, perUnit: undefined });
  assert.equal(shiftEnergy(1160, 1000, 8), null);
  assert.equal(shiftEnergy(1000, 1160, 0), null);
  assert.equal(shiftEnergy(1000, 1160, 8, 0), null);
});

test("peak demand reports every tied interval and rejects malformed intervals", () => {
  assert.deepEqual(peakDemand("5\n8\n6", 15), { kw: 32, intervals: [2] });
  assert.deepEqual(peakDemand("8\r\n5\r\n8", 15), { kw: 32, intervals: [1, 3] });
  for (const input of ["", "8\n\n6", "8\n-1", "8\n0x10", "8,6"]) {
    assert.equal(peakDemand(input, 15), null);
  }
  assert.equal(peakDemand("8", 0), null);
});

test("compressed air leak estimates annual energy and energy cost", () => {
  assert.deepEqual(compressedAirLeakCost(0.25, 6, 6000, 8), { kwh: 9000, cost: 72000 });
  assert.deepEqual(compressedAirLeakCost(0, 6, 6000, 8), { kwh: 0, cost: 0 });
  assert.equal(compressedAirLeakCost(0.25, 0, 6000, 8), null);
  assert.equal(compressedAirLeakCost(0.25, 6, 9000, 8), null);
  assert.equal(compressedAirLeakCost(0.25, 6, 6000, NaN), null);
  assert.equal(compressedAirLeakCost(0.25, 6, 6000, 1e308), null);
});
