const produtoService = require('../services/produtoService');

exports.listarProdutos = (req, res) => {
    const produtos = produtoService.listar();
    res.json(produtos);
};

exports.criarProduto = (req, res) => {
    try {
        const produto = produtoService.criar(req.body);
        res.status(201).json(produto);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
};

exports.atualizarProduto = (req, res) => {
    const id = req.params.id;
    const { preco } = req.body;
    try {
        const produto = produtoService.atualizar(id, preco);
        res.json(produto);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
};

exports.deletarProduto = (req, res) => {
    const id = req.params.id;
    try {
        produtoService.deletar(id);
        res.json({ mensagem: 'Produto removido com sucesso' });
    } catch (err) {
        res.status(404).json({ erro: err.message });
    }
};
