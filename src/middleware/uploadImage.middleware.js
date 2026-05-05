import createMulter from "../config/upload.multer.js";

const uploadImage = createMulter({
    Pasta: 'imagens',
    tiposPermtidos: ['image/png,', 'image/jpeg'],
    tamanhoArquivo: 10 * 1024 * 1024 //10 MB
}).single('image');

export default uploadImage;

