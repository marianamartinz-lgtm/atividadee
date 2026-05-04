class AssentoOcupadoException extends Error {
  constructor(message) {
    super(message);
    this.name = "AssentoOcupadoException";
    this.statusCode = 400;
  }
}

module.exports = AssentoOcupadoException;