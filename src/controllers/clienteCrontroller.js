import { Cliente } from "../models/Cliente.js";
import axios from "axios";
import { Telefone } from "../models/Telefone.js";
import { Endereco } from "../models/Endereco.js";
import clienteRepository from "../repositories/clienteRepository.js";

const clienteController = {

  criar: async (req, res) => {
    try {
      const { nome, cpf, telefone, cep, numero, complemento } = req.body;

      if (!nome || !cpf || !cep) {
        return res.status(400).json({
          message: "Nome, CPF e CEP são obrigatórios"
        });
      }

      const cepRegex = /^[0-9]{8}$/;
      if (!cepRegex.test(cep)) {
        return res.status(400).json({ message: 'Verifique o CEP fornecido' });
      }

      const respApi = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

      if (respApi.data.erro) {
        throw new Error('Erro ao consultar o CEP na API');
      }

      const cliente = Cliente.criar({ nome, cpf });

      const teleFone = Telefone.criar({ telefone });

      const endereco = Endereco.criar({
        numero: numero,
        complemento: complemento,
        logradoro: respApi.data.logradouro,
        bairro: respApi.data.bairro,
        cidade: respApi.data.localidade,
        uf: respApi.data.uf,
        cep: cep
      });

      console.log(endereco.numero);
      
      const result = await clienteRepository.criar(cliente, endereco, teleFone);

      res.status(201).json({ result });

    } catch (error) {

      if (error.message.includes("CPF")) {
        return res.status(400).json({
          message: error.message
        });
      }

      console.log(error);

      res.status(500).json({
        message: 'Ocorreu um erro no servidor',
        errorMessage: error.message
      });
    }
  },

  selecionar: async (req, res) => {
    try {
      const result = await clienteRepository.selecionar();
      res.json(result);
    } catch (error) {
      res.status(500).json({
        message: "Erro ao buscar clientes",
        errorMessage: error.message
      });
    }
  },

  editar: async (req, res) => {
    try {
      const { id } = req.params;
      const { nome, cpf } = req.body;

      if (!id || !nome || !cpf) {
        return res.status(400).json({
          message: "Id, nome e CPF são obrigatórios"
        });
      }

      const cliente = Cliente.criar({ nome, cpf });
      cliente.id = id;

      const result = await clienteRepository.editar(cliente);

      res.json(result);

    } catch (error) {
      res.status(500).json({
        message: "Erro ao atualizar cliente",
        errorMessage: error.message
      });
    }
  },

  deletar: async (req, res) => {
    try {
      const { id } = req.params;

      const result = await clienteRepository.deletar(id);

      res.json(result);

    } catch (error) {
      res.status(500).json({
        message: "Erro ao deletar cliente",
        errorMessage: error.message
      });
    }
  }

};

export default clienteController;