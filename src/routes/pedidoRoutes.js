import { Router } from "express";
import pedidoController from "../controllers/pedidoController.js";

const pedidoRoutes = Router();

pedidoRoutes.post('/', pedidoController.criar);
pedidoRoutes.get('/', pedidoController.selecionar);
pedidoRoutes.put('/:id', pedidoController.editar);
pedidoRoutes.delete('/:id', pedidoController.deletar);
pedidoRoutes.post('/item/:id', pedidoController.adicionarItem);
pedidoRoutes.put('/item/:id', pedidoController.editarItem);
pedidoRoutes.delete('/item/:id', pedidoController.excluirItem);

export default pedidoRoutes;