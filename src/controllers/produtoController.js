import { Produto } from "../models/Produto.js"
import produtosRepository from "../repositories/produtosRepository.js"

const produtoController = {
    criar: async (req, res ) => {
       try {
const { idCategoria, nome, valor } = req.body;
const caminhoImagem = req.file ? req.file.filename : null; // pega o caminho da imagem enviada
const produto = Produto.criar({idCategoria,nome,valor,caminhoImagem});
const result = await produtosRepository.criar(produto);

        res.status(201).json({ result });

        } catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'Ocorreu um erro no servidor',
            errorMessage: error.message
        });
       } 
    },

    editar: async (req, res ) => {
       try {
        const id = req.params.id;
        const { idCategoria, nome, valor } = req.body;

        const caminhoImagem = req.file ? req.file.filename : null;

        const produto = Produto.editar({idCategoria,nome,valor,caminhoImagem}, id);

        const result = await produtosRepository.editar(produto);

        res.status(200).json({ result });

        } catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'Ocorreu um erro no servidor',
            errorMessage: error.message
        });
       } 
    },

    deletar: async (req, res ) => {
       try {
        const id = req.params.id;
        const result = await produtosRepository.deletar(id)

        res.status(200).json({ result });

        } catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'Ocorreu um erro no servidor',
            errorMessage: error.message
        });
       } 
    },

    selecionar: async (req, res ) => {
       try {
        const result = await produtosRepository.selecionar();
        res.status(200).json({ result });

        } catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'Ocorreu um erro no servidor',
            errorMessage: error.message
        });
       } 
    },
} 

export default produtoController;