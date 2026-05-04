const filmes = require("../data/filmes");
const ReservaDTO = require("../dtos/ReservaDTO");
const IdadeInsuficienteException = require("../errors/IdadeInsuficienteException");
const AssentoOcupadoException = require("../errors/AssentoOcupadoException");

exports.reservar = (req, res, next) => {
  try {
    const dto = new ReservaDTO(req.body);

    // validação
    dto.validar();

    const filme = filmes.find(f => f.id === dto.filmeId);

    if (!filme) {
      return res.status(404).json({ erro: "Filme não encontrado" });
    }

    // regra idade
    if (dto.idade < filme.classificacao) {
      throw new IdadeInsuficienteException("Idade insuficiente para este filme");
    }

    // regra assento
    if (filme.assentosOcupados.includes(dto.assento)) {
      throw new AssentoOcupadoException("Assento já está ocupado");
    }

    // reserva
    filme.assentosOcupados.push(dto.assento);

    res.status(201).json({
      mensagem: "Reserva realizada com sucesso",
      filme: filme.nome,
      assento: dto.assento
    });

  } catch (err) {
    next(err);
  }
};