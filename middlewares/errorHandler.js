// middleware > e uma funcao que vai "fica no meio caminho"
// entre a requisicao do usuario (request) e a resposta do servidor (response)
function erroHandler( err, req, res, next) {
    console.log(err);

    res.status(400).json({
        error: err.message
    });
}

export default erroHandler;