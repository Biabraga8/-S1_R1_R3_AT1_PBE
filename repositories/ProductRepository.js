import pool from "../database/connection.js";

class ProductRepository {
async getAll(){
    const [rows] = await pool.query('SELECT * FROM produtos');
    return rows;
}

async getById(id){
    const [rows] = await pool.query('SELECT * FROM produtos WHERE id = ?', [id]);
    return rows[0];
}

async desativarPorCategoria(categoriaId){
    await pool.query("UPDATE produto SET status = 0 WHERE categoria_id = ?", {categoriaId})
}

async countByCategoria(categoriaId){
    // Buscar a quantidade de produtos relacionados a Categoria X

    const [rows] = await pool.query('SELECT COUNT(*) as TOTAL FROM produtos WHERE categoria_id = ?', [categoriaId])

    return rows[0].total;
}

async countDestaques() {
    const [rows] = await pool.query('SELECT * COUNT as total FROM produtos WHERE destaques = 1');
    return rows[0].total;
}

async createProduct(produto){
        const [result] = await pool.query(`INSERT INTO produtos (nome, descricao, preco, quantidade_estoque, status, destaque, marca, modelo, garantia_meses, categoria_id
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, 
            [
            produto.nome,  
            produto.descricao,
            produto.preco,
            produto.quantidade_estoque,
            produto.status,
            produto.destaque,
            produto.marca,
            produto.modelo,
            produto.garantia_meses,
            produto.categoria_id
            ]
        )

    return result.insertId; 
}

async updateProduct(id, produto){
        const [result] = await pool.query(`UPDATE produtos SET
        nome = ?,
        descricao = ?,
        preco = ?,
        quantidade_estoque = ?,
        status = ?,
        destaque = ?,
        marca =?,
        modelo = ?,
        garantia_meses = ?,
        categoria_id = ?
        WHERE id = ?
        `, [
        produto.nome, 
        produto.descricao,
        produto.preco,
        produto.quantidade_estoque,
        produto.status,
        produto.destaque,
        produto.marca,
        produto.modelo,
        produto.garantia_meses,
        produto.categoria_id,
        id
        ])

        return result.affectedRows;     
}

async deleteProduct(id) {
    const [result] = await pool.query(`DELETE FROM produtos WHERE id = ?`,[id])
    return result.affectedRows
}
}


export default new ProductRepository()