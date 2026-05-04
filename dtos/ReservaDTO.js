class ReservaDTO {
  constructor({ filmeId, assento, idade }) {
    this.filmeId = filmeId;
    this.assento = assento;
    this.idade = idade;
  }

  validar() {
    if (!this.filmeId || !this.assento || !this.idade) {
      throw new Error("Campos obrigatórios não preenchidos");
    }

    if (typeof this.idade !== "number") {
      throw new Error("Idade deve ser um número");
    }
  }
}

module.exports = ReservaDTO;