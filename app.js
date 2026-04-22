const express = require('express');
const app = express();

app.use(express.json());

const produtoRoutes = require('./routes/produtoRoutes');
app.use('/produto', produtoRoutes);

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});
