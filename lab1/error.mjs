class BadWordError extends Error {
    constructor(message) {
        super(message); // (1)
        this.name = "BadWordError"; // (2)
    }
}

export {BadWordError};