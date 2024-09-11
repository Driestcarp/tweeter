import assert from 'assert';


describe("POST", () => {
  describe("Correct POST", () => {
    it("A correct POST", async () => {
        let res = await fetch("http://localhost:1337/messages", {
              method: "POST",
              headers: {
                  "Content-Type": "application/json",
                  },
            body: JSON.stringify({
                  sender: "John Doe",
                  message: "johndoe@example.com",
            }),
          });
      assert.equal(res.status, 200);
      assert.equal(res.statusText, "OK")
    })
  });
  describe("Incorrect POST", () => {
    it("Wrong amount of parameters", async () => {
        let res = await fetch("http://localhost:1337/messages", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                },
            body: JSON.stringify({
                sender: "John Doe",
                message: "johndoe@example.com",
                troll: "heheheh"
            }),
        });
      assert.equal(res.status, 400);
      assert.equal(res.statusText, "Bad Request")
    })
    it("Bad word used", async () => {
      let res = await fetch("http://localhost:1337/messages", {
          method: "POST",
          headers: {
              "Content-Type": "application/json",
              },
          body: JSON.stringify({
              sender: "John Doe",
              message: "fuck.com"
          }),
      });
    assert.equal(res.status, 418);
    assert.equal(res.statusText, "I'm a Teapot")
  })
  });
});


describe("GET", () => {
  describe("Correct GET", () => {
    it("A correct GET (all messages)", async () => {
      let res = await fetch("http://localhost:1337/messages", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                }
      });
      assert.equal(res.status, 200);
      assert.equal(res.statusText, "OK")
    })
    it("A correct GET (specific message)", async () => {
        /*mId migth vary, check mongodb for a viable mId.*/
        let res = await fetch("http://localhost:1337/messages/mJ4K4RPckKb9JYhWuSzy", {
              method: "GET",
              headers: {
                    "Content-Type": "application/json",
                }
        });
        assert.equal(res.status, 200);
        assert.equal(res.statusText, "OK")
      })
  });
  describe("Incorrect GET", () => {
        it("GET on non-existing mId", async () => {
            let res = await fetch("http://localhost:1337/messages/maozedingdong20", {
                method: "GET",
                headers: {
                        "Content-Type": "application/json",
                    }
            });
            assert.notEqual(res.status, 200)
            assert.equal(res.status, 400)
            assert.equal(res.statusText, "Bad Request")
        })   
   })
});

describe("PATCH", () => {
  describe("Correct PATCH", () => {
    it("Correct PATCH Request (changing 'send'-status)", async () => {
      let res = await fetch("http://localhost:1337/messages/mJ4K4RPckKb9JYhWuSzy", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        }
    });
    assert.equal(res.status, 200)
    assert.equal(res.statusText, "OK")
    })
  }),
  describe("Incorrect PATCH", () => {
    it("Incorrect PATCH Request (non-existing mId)", async () => {
      let res = await fetch("http://localhost:1337/messages/maozedingdong20", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        }
    });
    assert.notEqual(res.status, 200)
    assert.equal(res.status, 400)
    assert.equal(res.statusText, "Bad Request")
    })
  })
});

describe("ALL", () => {
  describe("Correct ALL", () => {
    it("PATCH on wrong endpoint (405 error)", async () => {
      let res = await fetch("http://localhost:1337/messages", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        }
    });
    assert.notEqual(res.status, 200)
    assert.equal(res.status, 405)
    assert.equal(res.statusText, "Method Not Allowed")
    })
    it("DELETE on wrong endpoint (405 error)", async () => {
      let res = await fetch("http://localhost:1337/messages/maozedingdong20", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        }
    });
    assert.notEqual(res.status, 200)
    assert.equal(res.status, 405)
    assert.equal(res.statusText, "Method Not Allowed")
    })
    it("GET on non-existing endpoint (404 error)", async () => {
      let res = await fetch("http://localhost:1337/maozedingdong20", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        }
    });
    assert.notEqual(res.status, 200)
    assert.equal(res.status, 404)
    assert.equal(res.statusText, "Not Found")
    })
  });
});
      //   fetch("http://localhost:1337/messages", {
      //       method: "POST",
      //       headers: {
      //           "Content-Type": "application/json",
      //       },
      //       body: JSON.stringify({
      //           sender: "John Doe",
      //           message: "johndoe@example.com",
      //       }),
      //   });
