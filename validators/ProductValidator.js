export function validarCamposObrigatorios(produto) {
    const camposObrigatorios = ["nome", "preco", "descricao"];
    const camposFaltando = [];

    camposObrigatorios.forEach((campo) => {
        if(produto[campo] === undefined || 
        produto[campo] === null || 
        produto[campo].toString().trim() === ""){
// .trim() > Serve para remover espaços
            camposFaltando.push(campo)
        }
    })

    if(camposFaltando.length > 0){
        // .join() > e utilizado para juntar, transformar todos os elementos do array
        // em uma unica string
        // EXEMPLO
        // const frutas = ["maca", "banana", "uva"]
        // console.log(frutas.join()) > maca, banana, uva 
        throw new Error(`Campos obrigatorios nao preenchidos: ${camposFaltando.join(", ")}`)
    }
}

export function validarPreco(produto) {
    // typeof > Determina o tipo do dadoS
    if(typeof produto.preco !== "number" || produto.preco <= 0){
        throw new Error("Preco deve ser um numero maior que zero!")
    }
}

export function validarEstoque(produto) {
    if(produto.estoque === null || produto.estoque < 0) {
        throw new Error("Estoque nao pode ser negativo!");
    }
}