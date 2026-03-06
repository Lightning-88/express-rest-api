import supertest from "supertest";
import { app } from "../src/application/appConfig.js";

describe("/api/register", () => {
  it("should can register", async () => {
    const result = await supertest(app).post("/api/auth/register").send({
      name: "test",
      username: "test",
      email: "test",
      password: "rahasia",
    });

    expect(result.status).toBe(201);
  });

  it("should reject", async () => {
    const result = await supertest(app).post("/api/auth/register").send({
      name: "",
      username: "test",
      email: "test",
      password: "rahasia",
    });

    expect(result.status).toBe(400);
    expect(result.errors).toBe("");
  });
});

describe("/api/login", () => {
  it("should can login", async () => {
    const result = await supertest(app).post("/api/auth/login").send({
      username: "cok",
      password: "rahasia",
    });

    expect(result.status).toBe(200);
  });

  it("should reject", async () => {
    const result = await supertest(app).post("/api/auth/login").send({
      username: "cok",
      password: "",
    });

    expect(result.status).toBe(400);
  });
});
