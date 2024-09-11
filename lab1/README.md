# README
## Specifications
Specification 1 was used.

| Function     | Call | Method | Param Type | Example | Return Value |
| ------------ | ---- | ------ | ---------- | ------- | ------------ |
| Save new message  | ```/messages``` | ```POST``` | application/json | ```{ message: "New Message" }``` | HTTP 200 / HTTP 418 |
| Save new message  | ```/messages/{id}``` | ```PATCH``` |  |  | HTTP 200 |
| Save new message  | ```/messages/{id}``` | ```GET``` | |  | ```JSON``` |
| Save new message  | ```/messages``` | ```GET``` |   |   |  ```JSON``` |
| Save new message  | ```/messages``` | ```ALL``` |   |   | HTTP 404/405 |
| Save new message  | ```/messages/{id}``` | ```ALL``` |   |   | HTTP 404/405 |
## Example

### Usage
Run the code using:
```bash
npm install
npm start
```

Then visit ```http://localhost:1337/messages``` or ```http://localhost:1337/messages/<id>```in a browaser.

Or open the ```test.http``` file and press ```Send Request``` on the requste you want to send.
NOTE!
To do the above you need the ```REST Client``` extension for VS Code