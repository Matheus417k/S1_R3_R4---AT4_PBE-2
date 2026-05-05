export class Pedido{
    #id;
    #clienteid;
    #subTotal;
    #status;
    #dataCad;

    // CONSTRUTOR
    constructor(pClienteId, pSubTotal, pStatus, pId){
        this.#clienteid =pClienteId;
        this.#subTotal =pSubTotal;
        this.#status = pStatus;
        this.#id =pId;
    }

    //GETTERS
get id(){
    return this.#id;
}
get clienteId(){
    return this.#clienteid;
}
get subTotal(){
    return this.#subTotal;
}
get status(){
    return this.#status;
}
    //SETTERS
    set id(value){
        this.#validarId(value);
        this.#id = value;
    }
    set clienteId(value){
        this.#validarClienteId(value);
        this.#clienteid = value;
    }

    set subTotal(value){
        this.#validarSubTotal(value);
        this.#subTotal = value;
    }

    set status(value){
        this.#status = value;
    }


    //MÉTODOS AUXILIARES
    #validarId(value){
        if(value && value <= 0 ){
            throw new Error("verifique o ID informado")
        }
    }
    #validarClienteId(value){
        if(value && value <= 0 ){
            throw new Error("verifique o ID do Cliente informado")
        }
    }
    #validarSubTotal(value){
        if(!value || value  <= 0){
            throw new Error("Não foi possivel obter o subtotal")
        }
    }

    //DESING PATTERN

    static criar(dados){
        return new Pedido(dados.clienteId, dados.subTotal, dados.status, null);
    }
     static criar(dados, id){
        return new Pedido(dados.clienteId, dados.subTotal, dados.status, id);
    }
}