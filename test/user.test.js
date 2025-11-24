const app = require("../src/app");
const supertest = require("supertest");
const request = supertest(app);

describe("Cadastro de usuários", () => {
  test("Deve criar usuário com sucesso", () => {
    const date = Date.now();
    const email = `${date}@email.com`;

    const user = {
      name: "Nome Teste",
      email,
      password: "123465",
    };

    return request
      .post("/user")
      .send(user)
      .then((res) => {
        expect(res.statusCode).toEqual(200);
        expect(res.body.email).toEqual(email);
      })
      .catch((error) => {
        console.log(error);
      });
  });
});
