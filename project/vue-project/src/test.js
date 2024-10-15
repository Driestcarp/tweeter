// import assert from 'assert';
// import request from 'supertest';
// import { app } from './index.js';


// describe("POST", () => {
//   describe("Correct POST", () => {
//     it("A correct POST", async () => {
//       const res = await request(app)
//         .post("/messages")
//         .send({
//           sender: "John Doe",
//           message: "johndoe@example.com",
//         })
//         .set("Accept", "application/json");

//       assert.equal(res.status, 200);
//     });
//   });

//   describe("Incorrect POST", () => {
//     it("Wrong amount of parameters", async () => {
//       const res = await request(app)
//         .post("/messages")
//         .send({
//           sender: "John Doe",
//           message: "johndoe@example.com",
//           troll: "heheheh"
//         })
//         .set("Accept", "application/json");

//       assert.equal(res.status, 400);
//     });

//     it("Bad word used", async () => {
//       const res = await request(app)
//         .post("/messages")
//         .send({
//           sender: "John Doe",
//           message: "fuck.com"
//         })
//         .set("Accept", "application/json");

//       assert.equal(res.status, 418);
//     });
//   });
// });

// // GET tests
// describe("GET", () => {
//   describe("Correct GET", () => {
//     it("A correct GET (all messages)", async () => {
//       const res = await request(app)
//         .get("/messages")
//         .set("Accept", "application/json");

//       assert.equal(res.status, 200);
//     });

//     it("A correct GET (specific message)", async () => {
//       // Replace with an actual valid mId for your tests
//       const mId = "mJ4K4RPckKb9JYhWuSzy";
      
//       const res = await request(app)
//         .get(`/messages/${mId}`)
//         .set("Accept", "application/json");

//       assert.equal(res.status, 200);
//     });
//   });

//   describe("Incorrect GET", () => {
//     it("GET on non-existing mId", async () => {
//       const res = await request(app)
//         .get("/messages/maozedingdong20")
//         .set("Accept", "application/json");

//       assert.equal(res.status, 400);
//     });
//   });
// });

// // PATCH tests
// describe("PATCH", () => {
//   describe("Correct PATCH", () => {
//     it("Correct PATCH Request (changing 'read'-status)", async () => {
//       // Replace with an actual valid mId for your tests
//       const mId = "mJ4K4RPckKb9JYhWuSzy";

//       const res = await request(app)
//         .patch(`/messages/${mId}`)
//         .set("Accept", "application/json");

//       assert.equal(res.status, 200);
//     });
//   });

//   describe("Incorrect PATCH", () => {
//     it("Incorrect PATCH Request (non-existing mId)", async () => {
//       const res = await request(app)
//         .patch("/messages/maozedingdong20")
//         .set("Accept", "application/json");

//       assert.equal(res.status, 400);
//     });
//   });
// });

// // ALL methods tests
// describe("ALL", () => {
//   describe("Correct ALL", () => {
//     it("PATCH on wrong endpoint (405 error)", async () => {
//       const res = await request(app)
//         .patch("/messages")
//         .set("Accept", "application/json");

//       assert.equal(res.status, 405);
//     });

//     it("DELETE on wrong endpoint (405 error)", async () => {
//       const res = await request(app)
//         .delete("/messages/maozedingdong20")
//         .set("Accept", "application/json");

//       assert.equal(res.status, 405);
//     });

//     it("GET on non-existing endpoint (404 error)", async () => {
//       const res = await request(app)
//         .get("/maozedingdong20")
//         .set("Accept", "application/json");

//       assert.equal(res.status, 404);
//     });
//   });
// });
