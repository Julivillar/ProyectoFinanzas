import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../app";

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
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

describe("Auth - Registro", () => {
  it("debería registrar un usuario correctamente", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Julián",
        email: "julian@example.com",
        password: "Password123!",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("user");
    expect(res.body).toHaveProperty("token");
    expect(res.body.user.email).toBe("julian@example.com");
  });
});

describe("Auth - Login", () => {
  it("debería loguear un usuario con credenciales válidas", async () => {
    // 1. Crear usuario (simula el registro)
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Julián",
        email: "julian@example.com",
        password: "Password123!",
      });

    // 2. Probar login
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "julian@example.com",
        password: "Password123!",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("user");
    expect(res.body).toHaveProperty("token");
    expect(res.body.user.email).toBe("julian@example.com");
  });

  it("debería fallar con credenciales inválidas", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "noexiste@example.com",
        password: "incorrecta",
      });

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe("Credenciales inválidas");
  });
});

describe("Auth - Ruta protegida", () => {
  it("debería devolver el perfil del usuario si el token es válido", async () => {
    const registerRes = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Julián",
        email: "julian@example.com",
        password: "Password123!",
      });

    const token = registerRes.body.token;

    const res = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("user");
    expect(res.body.user.email).toBe("julian@example.com");
  });

  it("debería devolver 401 si el token no se proporciona", async () => {
    const res = await request(app).get("/api/auth/me");
    expect(res.statusCode).toBe(401);
  });
});
