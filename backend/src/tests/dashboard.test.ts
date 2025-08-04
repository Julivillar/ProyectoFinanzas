import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../app";

let mongoServer: MongoMemoryServer;
let token: string;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);

  // Crear usuario y token
  const res = await request(app).post("/api/auth/register").send({
    name: "Julián",
    email: "julian@example.com",
    password: "Password123!",
  });

  token = res.body.token;
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  const db = mongoose.connection.db;
  if (!db) return;

  const collections = await db.collections();
  for (const collection of collections) {
    await collection.deleteMany({});
  }
});

describe("Dashboard - Resumen general", () => {
  beforeEach(async () => {
    const base = {
      category: "test",
      date: "2025-08-01T10:00:00.000Z",
    };

    // 3 ingresos
    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 1000, type: "income" });

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 500, type: "income" });

    // 2 gastos
    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 300, type: "expense" });

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 100, type: "expense" });
  });

  it("debería devolver el resumen total de ingresos, gastos y balance", async () => {
    const res = await request(app)
      .get("/api/dashboard/summary")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.totalIncome).toBe(1500);
    expect(res.body.totalExpense).toBe(400);
    expect(res.body.balance).toBe(1100);
  });
});

describe("Dashboard - Resumen por categoría", () => {
  beforeEach(async () => {
    const base = {
      date: "2025-08-01T12:00:00.000Z",
    };

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 100, type: "expense", category: "comida" });

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 200, type: "expense", category: "comida" });

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 150, type: "expense", category: "ocio" });

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 1000, type: "income", category: "salario" });
  });

  it("debería devolver resumen por categoría solo para gastos", async () => {
    const res = await request(app)
      .get("/api/dashboard/by-category?type=expense")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toContainEqual({ category: "comida", total: 300 });
    expect(res.body).toContainEqual({ category: "ocio", total: 150 });
    expect(res.body.find((c: any) => c.category === "salario")).toBeUndefined();
  });
});

describe("Dashboard - Resumen mensual", () => {
  beforeEach(async () => {
    const base = {
      category: "comida"
    };

    // Enero 2025
    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 100, type: "expense", date: "2025-01-05T10:00:00.000Z" });

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 400, type: "income", date: "2025-01-10T10:00:00.000Z" });

    // Febrero 2025
    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 300, type: "expense", date: "2025-02-02T10:00:00.000Z" });

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 600, type: "income", date: "2025-02-15T10:00:00.000Z" });
  });

  it("debería devolver resumen agrupado por mes", async () => {
    const res = await request(app)
      .get("/api/dashboard/time-summary?groupBy=month")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([
      { period: "2025-01", income: 400, expense: 100 },
      { period: "2025-02", income: 600, expense: 300 }
    ]);
  });
});
