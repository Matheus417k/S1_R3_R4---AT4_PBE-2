import { connection } from "../config/Database.js";

const produtosRepository = {
  criar: async (produto) => {
    const sqlCategoria = "SELECT * FROM categorias WHERE id=?;";
    const [categoria] = await connection.execute(sqlCategoria, [produto.idCategoria]);

    if (categoria.length === 0) {
      throw new Error("Categoria não encontrada");
    }

    const sql = "INSERT INTO produtos (idCategoria, nome, valor, caminhoImagem, dataCad) VALUES (?,?,?,?,?);";
    const values = [produto.idCategoria,produto.nome,produto.valor,produto.caminhoImagem,produto.dataCad];
    const [rows] = await connection.execute(sql, values);
    return rows;
  },

  editar: async (produto) => {
    const sqlCategoria = "SELECT * FROM categorias WHERE id=?;";
    const [categoria] = await connection.execute(sqlCategoria, [produto.idCategoria]);

    if (categoria.length === 0) {
      throw new Error("Categoria não encontrada");
    }

    const sql = "UPDATE produtos SET idCategoria=?, nome=?, valor=?, caminhoImagem=? WHERE id=?;";
    const values = [
      produto.idCategoria,
      produto.nome,
      produto.valor,
      produto.caminhoImagem,
      produto.id
    ];

    const [rows] = await connection.execute(sql, values);
    return rows;
  },

  selecionar: async () => {
    const sql = "SELECT * FROM produtos;";
    const [rows] = await connection.execute(sql);
    return rows;
  },

  deletar: async (id) => {
    const sql = "DELETE FROM produtos WHERE id=?;";
    const values = [id];
    const [rows] = await connection.execute(sql, values);
    return rows;
  }
};

export default produtosRepository;