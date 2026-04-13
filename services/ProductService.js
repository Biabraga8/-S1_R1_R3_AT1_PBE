import ProductModel from "../models/ProductModels.js"
import CategoryRepository from "../repositories/CategoryRepository.js";
import ProductRepository from "../repositories/ProductRepository.js";
import { validarCamposObrigatorios, validarPreco, validarEstoque } from "../validators/ProductValidator.js";

class ProductService {
    async listar(){
        return await ProductRepository.getAll();
    }

    async criarProduto(data) {
        validarCamposObrigatorios(data)
        validarPreco(data)
        validarEstoque(data)

        let categoria = await CategoryRepository.getById(data.categoria_id)


        if(!categoria) {
            throw new Error("Categoria nao existe!")
        }

        if(categoria.status === 0) {
            throw new Error("Nao e possivel cadastrar produto em categoria desativada")
        }

        if(data.destaque){
            let quantidadeDestaque = await ProductRepository.countDestaques()
            
                if(quantidadeDestaque >= 5){
                    throw new Error("Limite de produtos em destaque atingido")
                }
        }
        // model > cuida da estrutura dos dados
        const produto = new ProductModel(data);

        // repository > cuida do banco(INSERT, UPDATE, SELECT)
        return await ProductRepository.createProduct(produto);
    }

    async atualizar(id, data) {
        if(!id) {
            throw new Error("Id do Produto e obrigatorio")
        }

        const produtoAtual = await ProductRepository.getById(id)

        if(!produtoAtual) {
            throw new Error("Produto nao encontrado!")
        }

        if(data.categoria_id) {
            const categoria = await CategoryRepository.getById(data.categoria_id)

            if(!categoria || categoria.status === 0){
            new Error("categoria desativada ou invalida!!")
            }
        }

        validarCamposObrigatorios(data);
        validarPreco(data);
        validarEstoque(data);
        
        if(data.destaque && !produtoAtual.destaque) {
            const totalDestaque = await ProductRepository.countDestaques();

        if(totalDestaque >= 5){
            throw new Error("Limete de produtos em destaque foi atingido!")
        }
    }
        const produto = new ProductRepository(data);

        return await ProductRepository.updateProduct(id, produto)
    }

    async deletar(id) {
        if(!id) {
            throw new Error("ID do Produto e obrigatorio")
        }

        if(id )

        return await ProductRepository.deleteProduct(id)
    }
}

export default new ProductService();
