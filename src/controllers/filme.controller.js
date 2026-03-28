let filmes = [];
let proximoId = 1;

class FilmeController {

  async listar(req, res) {
    res.json(filmes);
  }

  async criar(req, res) {
    const { titulo, ano, genero, diretor } = req.body;

    if (!titulo) {
      return res.status(400).json({ erro: 'O campo "titulo" é obrigatório' });
    }

    const novoFilme = { id: proximoId++, titulo, ano, genero, diretor };
    filmes.push(novoFilme);

    res.status(201).json(novoFilme);
  }

}

module.exports = new FilmeController();