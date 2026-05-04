class IdadeInsuficienteException extends Error {
  constructor(message) {
    super(message);
    this.name = "IdadeInsuficienteException";
    this.statusCode = 400;
  }
}

module.exports = IdadeInsuficienteException;