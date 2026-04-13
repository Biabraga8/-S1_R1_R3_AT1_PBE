import CategoryService from '../services/CategoryService.js';



class CategoryController {
    async index(req, res) {
    try {
    const categoria = await CategoryService.ListaCategoria();
    return res.json(categoria);
    }  catch (error) {
    console.log(error);
    return res.status(500).json({error: "erro ao buscar a categoria"});
    }  
    }

    async store(req, res) {
    try {
    const categoria = req.body;
    
    await CategoryService.CriarCategoria(categoria);
    res.status(281).json({ message: "categoria cadastrada com sucesso!" });
    } catch (error) {
    res.status(500).json({ error: "Erro ao criar categoria" });
    }
}

    async  update(req, res, next) {
    try {
    const { id } = req.params
    const categoria = req.body
    
    await CategoryService.EditarCategoria(id, categoria);
    res.status(201).json({message: "Categoria atualizada com sucesso!"})
} catch (error) {
    next(error)
}
}

async  destroy(req, res, next) {
try {
    const {id} = req.params  
    
    await CategoryService.DeletarCategoria(id);
    res.status(200).json({message: "Categoria apagada com sucesso!"})
} catch (error) {
    next(error)
    }
    }

}


export default new CategoryController()
