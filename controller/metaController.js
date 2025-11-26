const Meta = require('../models/Meta');

exports.listarMetas = (req, res) => {
  try {
    const metas = Meta.listar();
    res.json(metas);
  } catch (error) {
    console.error('Erro ao listar metas:', error);
    res.status(500).send('Erro ao buscar metas');
  }
};

exports.criarMeta = (req, res) => {
  try {
    const { acao, prazo, executor, responsavel, status } = req.body;

    const nova = Meta.criar({
      acao,
      prazo,
      executor,
      responsavel,
      status: status === true || status === 'true'
    });

    res.status(201).json(nova);
  } catch (error) {
    console.error('Erro ao criar meta:', error);
    res.status(500).send('Erro ao criar meta');
  }
};

exports.atualizarMeta = (req, res) => {
  try {
    const id = req.params.id;
    const { acao, prazo, executor, responsavel, status } = req.body;

    const existente = Meta.buscarPorId(id);
    if (!existente) return res.status(404).send('Meta não encontrada');

    const atualizada = Meta.atualizar(id, {
      acao,
      prazo,
      executor,
      responsavel,
      status: status === true || status === 'true'
    });

    res.json(atualizada);
  } catch (error) {
    console.error('Erro ao atualizar meta:', error);
    res.status(500).send('Erro ao atualizar meta');
  }
};

exports.deletarMeta = (req, res) => {
  try {
    const id = req.params.id;

    const existente = Meta.buscarPorId(id);
    if (!existente) return res.status(404).send('Meta não encontrada');

    Meta.deletar(id);
    res.status(204).send();
  } catch (error) {
    console.error('Erro ao deletar meta:', error);
    res.status(500).send('Erro ao deletar meta');
  }
};
