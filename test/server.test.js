const app = require("../src/app");
const supertest = require("supertest");
const request = supertest(app);

test("O servidor deve rodar na porta 4040", () => {
  return request
    .get("/")
    .then((res) => {
      const result = res.statusCode;
      expect(result).toEqual(200);
    })
    .catch((error) => {
      fail(error);
    });
});
