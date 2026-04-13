import Category from "../models/CategoryModels.js"
import CategoryRepository from "../repositories/CategoryRepository.js"
import ProductRepository from "../repositories/ProductRepository.js"


class CategoryService{
    async desativar(id){
        if(!id || isNaN(id)){
            throw new Error("ID da categoria e obrigatorio!")
        }
        // verificando se a categoria existe 
        const categoria = Category.getById(id)
        
        if(!categoria){
            throw new Error("Categoria nao encontrada")
        }

        // Desativando a categoria encontrada
        await Category.updateStatus(id, 0)

        // Desativando produtos da categoria
        await ProductRepository.desativarPorCategoria(id)

        return { message: "Categoria e produtos desativados com sucesso" }
    }

    // async delete(id) {
    //     const totalProdutos = await ProductRepository.countByCategoria(id);

    //     if(totalProdutos > 0) {
    //         throw new Error("Nao e possivel deletar categoria com produtos vinculados")
    //     }

    //     return await Category.deleteCategory(id);
    // }

    async ListaCategoria (){
        return await CategoryRepository.getAllCategory();
    }

    async CriarCategoria(data){
        const categoria = new Category(data)

        return await CategoryRepository.createCategory(categoria);
    }
    
    async EditarCategoria(id, data){
        if(!id) {
            throw new Error("o ID e obrigatorio")
        }

        let categoria = await CategoryRepository.getById(id)

        console.log(categoria)

        if(!categoria){
                throw new Error("categoria não existe!")
        }
        
        categoria = new Category(data)

        return await CategoryRepository.upadateCategory(id,categoria)
    }

    async DeletarCategoria(id){
        const todosProdutos = await ProductRepository.countByCategoria(id)

        if(todosProdutos > 0) {
        throw new Error("Nao e possivel deletar categoria com produtos vinculados")
        }

        const totalCategoria = await CategoryRepository.getById(id);

        if(!totalCategoria) {
            throw new Error("Esse id da categoria nao e valido")
    }

    return await CategoryRepository.deleteCategory(id)

}
}

export default new CategoryService();