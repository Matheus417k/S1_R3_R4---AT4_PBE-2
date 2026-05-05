import { connection } from "../config/Database.js";

const clienteRepository = {

  criar: async (cliente, endereco, telefone) => {
    const conn = await connection.getConnection();

    try {
      await conn.beginTransaction();

      const sql = "INSERT INTO clientes (Nome, Cpf) VALUES (?, ?);";
      const values = [cliente.nome, cliente.cpf];
      const [rows] = await conn.execute(sql, values);

      const sqlTel = "INSERT INTO telefone (idCliente, Telefone) VALUES (?, ?);";
      const valuesTel = [rows.insertId, telefone.telefone];
      const [rowsTel] = await conn.execute(sqlTel, valuesTel);

      console.log(rows.insertId,
        endereco.cep,
        endereco.logradoro,
        endereco.numero,
        endereco.complemento,
        endereco.bairro,
        endereco.cidade,
        endereco.uf);


      const sqlEnd = "INSERT INTO endereco (idCliente, Cep, logradoro, Numero, Complemento, Bairro, Cidade, Uf) VALUES (?, ?, ?, ?, ?, ?, ?, ?);";
      const valuesEnd = [
        rows.insertId,
        endereco.cep,
        endereco.logradoro,
        endereco.numero,
        endereco.complemento,
        endereco.bairro,
        endereco.cidade,
        endereco.uf
      ];
      const [rowsEnd] = await conn.execute(sqlEnd, valuesEnd);

      await conn.commit();

      return { rows, rowsTel, rowsEnd };

    } catch (error) {
      await conn.rollback();
      throw new Error(error);
    }
    finally {
      conn.release();
    }
  },

  editar: async (cliente) => {
    const sql = "UPDATE clientes SET Nome=?, Cpf=? WHERE id=?;";
    const values = [cliente.nome, cliente.cpf, cliente.id];
    const [rows] = await connection.execute(sql, values);
    return rows;
  },

  selecionar: async () => {
    const sql = `
    
  SELECT 
  c.id, c.nome, c.cpf, c.DataCad,
  t.telefone,
  e.Logradoro, e.Complemento, e.Bairro, e.Cidade, e.Numero, e.Cep, e.Uf
  FROM clientes as c 
  INNER JOIN telefone as t
  ON c.id = t.idCliente
  INNER JOIN endereco as e
  ON c.id = e.idCliente;`;
    const [rows] = await connection.execute(sql);


    //O professor Florisvaldo me ensinou a montar uma consulta SQL usando JOIN para 
    // juntar dados de várias tabelas. Nesse caso, a gente pega informações do cliente, junto com o 
    // telefone e o endereço dele.

    //A consulta começa selecionando os campos principais da tabela de clientes, como id, nome, 
    // cpf e data de cadastro. Depois, ela também traz o telefone e os dados de endereço, como logradouro, 
    // complemento, bairro, cidade, número, CEP e UF.

    //Para fazer essa ligação entre as tabelas, usamos o INNER JOIN, relacionando todas elas pelo id do 
    // cliente. Assim, o sistema só traz os registros que realmente têm correspondência nas três tabelas.

    //Resumindo: é uma forma de juntar tudo em uma única consulta, trazendo os 
    // dados completos do cliente (dados pessoais, telefone e endereço) de forma organizada.

    return rows;
  },

  deletar: async (id) => {
    const sql = "DELETE FROM clientes WHERE id=?;";
    const values = [id];
    const [rows] = await connection.execute(sql, values);
    return rows;
  }

};

export default clienteRepository;