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

describe("Categorías - Crear", () => {
  it("debería crear una categoría válida", async () => {
    const res = await request(app)
      .post("/api/categories")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "comida",
        type: "expense",
        color: "#FF5733"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.category).toHaveProperty("name", "comida");
    expect(res.body.category).toHaveProperty("type", "expense");
    expect(res.body.category).toHaveProperty("color", "#FF5733");
  });
});

describe("Categorías - Listar", () => {
  beforeEach(async () => {
    await request(app)
      .post("/api/categories")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "comida", type: "expense", color: "#ff0000" });

    await request(app)
      .post("/api/categories")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "salario", type: "income", color: "#00ff00" });
  });

  it("debería devolver todas las categorías del usuario", async () => {
    const res = await request(app)
      .get("/api/categories")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.categories).toHaveLength(2);
    expect(res.body.categories[0]).toHaveProperty("name");
    expect(res.body.categories[0]).toHaveProperty("type");
  });
});

describe("Categorías - Editar", () => {
  let categoryId: string;

  beforeEach(async () => {
    const res = await request(app)
      .post("/api/categories")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "ocio",
        type: "expense",
        color: "#123456",
      });

    categoryId = res.body.category._id;
  });

  it("debería editar el nombre de la categoría", async () => {
    const res = await request(app)
      .put(`/api/categories/${categoryId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "entretenimiento" });

    expect(res.statusCode).toBe(200);
    expect(res.body.category).toHaveProperty("name", "entretenimiento");
  });

  it("debería devolver 404 si la categoría no existe", async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const res = await request(app)
      .put(`/api/categories/${fakeId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "nueva" });

    expect(res.statusCode).toBe(404);
  });
});

describe("Categorías - Eliminar", () => {
  let categoryId: string;

  beforeEach(async () => {
    const res = await request(app)
      .post("/api/categories")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "eliminar",
        type: "income",
        color: "#00ff00",
      });

    categoryId = res.body.category._id;
  });

  it("debería eliminar una categoría existente", async () => {
    const res = await request(app)
      .delete(`/api/categories/${categoryId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(204);

    const check = await request(app)
      .get("/api/categories")
      .set("Authorization", `Bearer ${token}`);

    expect(check.body.categories.find((c: any) => c._id === categoryId)).toBeUndefined();
  });

  it("debería devolver 404 si la categoría no existe", async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const res = await request(app)
      .delete(`/api/categories/${fakeId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(404);
  });
});
