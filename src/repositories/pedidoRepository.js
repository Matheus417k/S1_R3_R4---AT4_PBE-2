import { connection } from "../config/Database.js";

const pedidoRepository = {

  criar: async (pedido, itens) => {
    const conn = await connection.getConnection();

    try {
      await conn.beginTransaction();

      const sqlPed =
        "INSERT INTO pedidos (ClienteId, SubTotal, Status) VALUES (?, ?, ?);";

      const valuesPed = [
        pedido.clienteId,
        pedido.subTotal,
        pedido.status
      ];

      const [rowsPed] = await conn.execute(sqlPed, valuesPed);

      itens.forEach(async item => {

        const sqlItens =
          "INSERT INTO itens_pedidos (PedidoId, ProdutoId, Quantidade, ValorItem) VALUES (?, ?, ?, ?);";

        const valuesItens = [
          rowsPed.insertId,
          item.produtoId,
          item.quantidade,
          item.valorItem
        ];

        await conn.execute(sqlItens, valuesItens);
      });

      await conn.commit();

      return rowsPed;

    } catch (error) {
      await conn.rollback();
      throw new Error(error);
    } finally {
      conn.release();
    }
  },

  selecionar: async () => {
    const sql = "SELECT * FROM pedidos;";
    const [rows] = await connection.execute(sql);
    return rows;
  },

  editar: async (id, status) => {
    const sql = "UPDATE pedidos SET Status=? WHERE Id=?;";
    const values = [status, id];

    const [rows] = await connection.execute(sql, values);
    return rows;
  },

  adicionarItem: async (id, item) => {

    const sql =
      "INSERT INTO itens_pedidos (PedidoId, ProdutoId, Quantidade, ValorItem) VALUES (?, ?, ?, ?);";

    const values = [
      id,
      item.produtoId,
      item.quantidade,
      item.valorItem
    ];

    const [rows] = await connection.execute(sql, values);

    await pedidoRepository.atualizarSubtotal(id);

    return rows;
  },

  editarItem: async (id, quantidade) => {

    const sqlBusca = "SELECT PedidoId FROM itens_pedidos WHERE Id=?;";
    const [pedido] = await connection.execute(sqlBusca, [id]);

    const sql =
      "UPDATE itens_pedidos SET Quantidade=? WHERE Id=?;";

    const values = [quantidade, id];

    const [rows] = await connection.execute(sql, values);

    await pedidoRepository.atualizarSubtotal(pedido[0].PedidoId);

    return rows;
  },

  excluirItem: async (id) => {

    const sqlBusca = "SELECT PedidoId FROM itens_pedidos WHERE Id=?;";
    const [pedido] = await connection.execute(sqlBusca, [id]);

    const sql = "DELETE FROM itens_pedidos WHERE Id=?;";
    const [rows] = await connection.execute(sql, [id]);

    await pedidoRepository.atualizarSubtotal(pedido[0].PedidoId);

    return rows;
  },

  atualizarSubtotal: async (id) => {

    const sql =
      "SELECT * FROM itens_pedidos WHERE PedidoId=?;";

    const [rows] = await connection.execute(sql, [id]);

    let total = 0;

    rows.forEach(item => {
      total = total + (item.Quantidade * item.ValorItem);
    });

    const sqlPed =
      "UPDATE pedidos SET SubTotal=? WHERE Id=?;";

    await connection.execute(sqlPed, [total, id]);
  },

  deletar: async (id) => {
    const sql = "DELETE FROM pedidos WHERE Id=?;";
    const values = [id];

    const [rows] = await connection.execute(sql, values);
    return rows;
  }

};

export default pedidoRepository;