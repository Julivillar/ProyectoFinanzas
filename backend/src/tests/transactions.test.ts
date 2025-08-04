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

  // Creamos un usuario y obtenemos token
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

describe("Transacciones - Crear", () => {
  it("debería crear una transacción válida", async () => {
    const res = await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 50,
        type: "expense",
        category: "comida",
        date: "2025-08-03T12:00:00.000Z",
        description: "almuerzo",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("transaction");
    expect(res.body.transaction.amount).toBe(50);
    expect(res.body.transaction.type).toBe("expense");
  });
});

describe("Transacciones - Obtener", () => {
  beforeEach(async () => {
    const base = {
      category: "comida",
      date: "2025-08-01T12:00:00.000Z",
    };

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 50, type: "expense", description: "almuerzo" });

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, amount: 1000, type: "income", category: "salario" });
  });

  it("debería devolver todas las transacciones del usuario", async () => {
    const res = await request(app)
      .get("/api/transactions")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.transactions).toHaveLength(2);
  });

  it("debería filtrar por tipo 'income'", async () => {
    const res = await request(app)
      .get("/api/transactions?type=income")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.transactions).toHaveLength(1);
    expect(res.body.transactions[0].type).toBe("income");
  });
});

describe("Transacciones - Editar", () => {
  let transactionId: string;

  beforeEach(async () => {
    const res = await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 100,
        type: "expense",
        category: "ropa",
        date: "2025-08-04T10:00:00.000Z",
        description: "camiseta nueva",
      });

    transactionId = res.body.transaction._id;
  });

  it("debería editar el monto de una transacción", async () => {
    const res = await request(app)
      .put(`/api/transactions/${transactionId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ amount: 200 });

    expect(res.statusCode).toBe(200);
    expect(res.body.transaction).toHaveProperty("amount", 200);
  });

  it("debería devolver 404 si la transacción no existe", async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app)
      .put(`/api/transactions/${fakeId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ amount: 300 });

    expect(res.statusCode).toBe(404);
  });
});

describe("Transacciones - Eliminar", () => {
  let transactionId: string;

  beforeEach(async () => {
    const res = await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 75,
        type: "income",
        category: "regalo",
        date: "2025-08-04T09:00:00.000Z",
        description: "cumpleaños",
      });

    transactionId = res.body.transaction._id;
  });

  it("debería eliminar una transacción existente", async () => {
    const res = await request(app)
      .delete(`/api/transactions/${transactionId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(204);

    // Verifica que ya no existe
    const check = await request(app)
      .get("/api/transactions")
      .set("Authorization", `Bearer ${token}`);

    expect(check.body.transactions.find((t: any) => t._id === transactionId)).toBeUndefined();
  });

  it("debería devolver 404 si la transacción no existe", async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const res = await request(app)
      .delete(`/api/transactions/${fakeId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(404);
  });
});

describe("Transacciones - Filtro por fecha", () => {
  beforeEach(async () => {
    const base = {
      amount: 50,
      type: "expense",
      category: "comida",
      description: "menú del día",
    };

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, date: "2025-08-01T12:00:00.000Z" }); // dentro del rango

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, date: "2025-08-15T12:00:00.000Z" }); // dentro del rango

    await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ ...base, date: "2025-09-01T12:00:00.000Z" }); // fuera del rango
  });

  it("debería devolver solo transacciones entre dos fechas", async () => {
    const res = await request(app)
      .get("/api/transactions?from=2025-08-01&to=2025-08-31")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.transactions).toHaveLength(2);
    for (const t of res.body.transactions) {
      const d = new Date(t.date);
      expect(d >= new Date("2025-08-01")).toBe(true);
      expect(d <= new Date("2025-08-31")).toBe(true);
    }
  });
});
