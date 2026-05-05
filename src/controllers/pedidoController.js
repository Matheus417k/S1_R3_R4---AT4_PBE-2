import { ItensPedido } from "../models/ItensPedido.js";
import { statusPed } from "../enums/statusPedido.js";
import pedidoRepository from "../repositories/pedidoRepository.js";
import { Pedido } from "../models/Pedido.js";

const pedidoController = {

  criar: async (req, res) => {
    try {
      const { clienteId, itens } = req.body;

      const itensPedido = itens.map(item =>
        ItensPedido.criar({
          produto: item.produtoId,
          quantidade: item.quantidade,
          valorItem: item.valorItem
        })
      );

      const subTotal = ItensPedido.calcularSubTotalItens(itensPedido);

      const pedido = Pedido.criar({
        clienteId,
        subTotal,
        status: statusPed.ABERTO
      });

      const result = await pedidoRepository.criar(pedido, itensPedido);

      res.status(201).json({ result });

    } catch (error) {
      res.status(500).json({
        message: "Erro ao criar pedido",
        errorMessage: error.message
      });
    }
  },

  selecionar: async (req, res) => {
    try {
      const result = await pedidoRepository.selecionar();
      res.json(result);

    } catch (error) {
      res.status(500).json({
        message: "Erro ao buscar pedidos",
        errorMessage: error.message
      });
    }
  },

  editar: async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const result = await pedidoRepository.editar(id, status);

      res.json(result);

    } catch (error) {
      res.status(500).json({
        message: "Erro ao editar pedido",
        errorMessage: error.message
      });
    }
  },

  adicionarItem: async (req, res) => {
    try {
      const { id } = req.params;
      const { produtoId, quantidade, valorItem } = req.body;

      const item = ItensPedido.criar({
        produto: produtoId,
        quantidade,
        valorItem
      });

      const result = await pedidoRepository.adicionarItem(id, item);

      res.json(result);

    } catch (error) {
      res.status(500).json({
        message: "Erro ao adicionar item",
        errorMessage: error.message
      });
    }
  },

  editarItem: async (req, res) => {
    try {
      const { id } = req.params;
      const { quantidade } = req.body;

      const result = await pedidoRepository.editarItem(id, quantidade);

      res.json(result);

    } catch (error) {
      res.status(500).json({
        message: "Erro ao editar item",
        errorMessage: error.message
      });
    }
  },

  excluirItem: async (req, res) => {
    try {
      const { id } = req.params;

      const result = await pedidoRepository.excluirItem(id);

      res.json(result);

    } catch (error) {
      res.status(500).json({
        message: "Erro ao excluir item",
        errorMessage: error.message
      });
    }
  },

  deletar: async (req, res) => {
    try {
      const { id } = req.params;

      const result = await pedidoRepository.deletar(id);

      res.json(result);

    } catch (error) {
      res.status(500).json({
        message: "Erro ao deletar pedido",
        errorMessage: error.message
      });
    }
  }

};

export default pedidoController;