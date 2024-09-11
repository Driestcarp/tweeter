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
})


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
