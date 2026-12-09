import { beforeEach, describe, expect, it, vi } from "vitest";
import { dailyRates, saveRatePeriod, type RatePeriod, type RatePeriodInput } from "./accommodationRates";

const { from, update, eq } = vi.hoisted(() => ({ from: vi.fn(), update: vi.fn(), eq: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from } }));

const p = (o: Partial<RatePeriod>): RatePeriod => ({
  id: Math.random().toString(), ruleId: "r", name: "T", unitId: null, from: "2030-01-01", to: "2030-01-04",
  currency: "USD", price: 100, minNights: 1, active: true, ...o,
});

describe("guardado de precio por noche", () => {
  const input: RatePeriodInput = { name: "QA", unitId: null, from: "2030-01-01", to: "2030-01-02", currency: "USD", price: "", minNights: 1 };
  beforeEach(() => {
    vi.clearAllMocks();
    from.mockReturnValue({ update });
    update.mockReturnValue({ eq });
    eq.mockResolvedValue({ error: null });
  });
  it("no crea una tarifa con precio vacío ni escribe registros", async () => {
    await expect(saveRatePeriod("demo", input)).rejects.toThrow("Ingresá el precio por noche.");
    expect(from).not.toHaveBeenCalled();
  });
  it("no reemplaza una tarifa existente por cero al vaciar el precio", async () => {
    await expect(saveRatePeriod("demo", input, p({ price: 100 }))).rejects.toThrow("Ingresá el precio por noche.");
    expect(from).not.toHaveBeenCalled();
  });
  it("rechaza un precio compuesto solo por espacios", async () => {
    await expect(saveRatePeriod("demo", { ...input, price: "  " })).rejects.toThrow("Ingresá el precio por noche.");
    expect(from).not.toHaveBeenCalled();
  });
  it("conserva un precio explícito de USD 150.50", async () => {
    await saveRatePeriod("demo", { ...input, price: "150.50" }, p({}));
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ value: 150.5, currency: "USD" }));
  });
  it("distingue un cero explícito de un campo vacío", async () => {
    await saveRatePeriod("demo", { ...input, price: "0" }, p({}));
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ value: 0 }));
  });
  it.each([NaN, Infinity, -1, "inválido"])("rechaza precio no válido %s sin escribir", async (price) => {
    await expect(saveRatePeriod("demo", { ...input, price }, p({}))).rejects.toThrow("El precio por noche debe ser 0 o mayor.");
    expect(from).not.toHaveBeenCalled();
  });
});

describe("dailyRates (calendario)", () => {
  it("marca cada noche del período, incluida la última", () => {
    const m = dailyRates([p({})], null);
    expect([...m.keys()]).toEqual(["2030-01-01", "2030-01-02", "2030-01-03", "2030-01-04"]);
  });
  it("días sin tarifa no tienen precio (nunca 0)", () => {
    expect(dailyRates([p({})], null).get("2030-01-05")).toBeUndefined();
  });
  it("superposición del mismo nivel = conflicto, sin precio", () => {
    const m = dailyRates([p({ price: 100 }), p({ from: "2030-01-03", to: "2030-01-06", price: 120 })], null);
    expect(m.get("2030-01-02")).toMatchObject({ kind: "rate", price: 100 });
    expect(m.get("2030-01-03")).toEqual({ kind: "conflict", level: "general" });
    expect(m.get("2030-01-05")).toMatchObject({ kind: "rate", price: 120 });
  });
  it("la tarifa de la unidad prevalece sobre la general, solo para esa unidad", () => {
    const ps = [p({}), p({ unitId: "u1", from: "2030-01-01", to: "2030-01-02", price: 80 })];
    expect(dailyRates(ps, "u1").get("2030-01-01")).toMatchObject({ price: 80, level: "unit" });
    expect(dailyRates(ps, "u1").get("2030-01-03")).toMatchObject({ price: 100, level: "general" });
    expect(dailyRates(ps, "u2").get("2030-01-01")).toMatchObject({ price: 100 });
    expect(dailyRates(ps, null).get("2030-01-01")).toMatchObject({ price: 100 });
  });
  it("conserva la estadía mínima e ignora inactivas", () => {
    const m = dailyRates([p({ minNights: 3 }), p({ from: "2030-01-10", to: "2030-01-10", active: false })], null);
    expect(m.get("2030-01-01")).toMatchObject({ minNights: 3 });
    expect(m.get("2030-01-10")).toBeUndefined();
  });
});
