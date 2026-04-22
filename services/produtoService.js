const produtos = [
    { id: 1, nome: 'Notebook', preco: 3500 },
    { id: 2, nome: 'Mouse', preco: 80 }
];

exports.listar = () => {
    return produtos;
};

exports.criar = (produto) => {
    if (!produto.preco || produto.preco <= 0) {
        throw new Error('Preco invalido: deve ser maior que zero');
    }
    if (!produto.nome) {
        throw new Error('Nome do produto e obrigatorio');
    }
    produto.id = produtos.length + 1;
    produtos.push(produto);
    return produto;
};

exports.atualizar = (id, preco) => {
    const produto = produtos.find(p => p.id == id);
    if (!produto) throw new Error('Produto nao encontrado');
    if (!preco || preco <= 0) throw new Error('Preco invalido: deve ser maior que zero');
    produto.preco = preco;
    return produto;
};

exports.deletar = (id) => {
    const index = produtos.findIndex(p => p.id == id);
    if (index === -1) throw new Error('Produto nao encontrado');
    produtos.splice(index, 1);
};
