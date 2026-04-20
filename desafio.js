let express = require('express')
let uuid = require('uuid')

let app = express()
app.use(express.json())
let porta = 3000

let listaPedidos = []


let verificarId = (req, resp, next) => {
    let {id} = req.params

    let pedidoEncontrado = listaPedidos.findIndex(usuario => usuario.id === id)

    if (pedidoEncontrado < 0) {
        return resp.json({status: "Pedido não encontrado"})
    }

    req.pedidoParaAlterar = pedidoEncontrado

    next()
}


app.post('/order', (req, resp) => {
    let {order, nomeCliente, price, status} = req.body

    let pedido = {
        id: uuid.v4(),
        order: order,
        nomeCliente: nomeCliente,
        price: price,
        status: status
    }

    listaPedidos.push(pedido)

    return resp.json(pedido)

})

app.get('/order', (req, resp) => {
    return resp.json(listaPedidos)
})

app.put('/order/:id', verificarId, (req, resp) => {
    let {id} = req.params
    let {order, nomeCliente, price, status} = req.body

     let pedidoAlterado = {
        id: id,
        order: order,
        nomeCliente: nomeCliente,
        price: price,
        status: status
    }

    listaPedidos[req.pedidoParaAlterar] = pedidoAlterado

    return resp.json(pedidoAlterado)
})

app.delete('/order/:id', verificarId, (req, resp) => {
    let {id} = req.params

    listaPedidos.splice(req.pedidoParaAlterar, 1)

    return resp.json({status: "Pedido cancelado"})
})


app.get('/order/:id', verificarId, (req, resp) => {
    return resp.json(listaPedidos[req.pedidoParaAlterar])
})


app.patch('/order/:id', verificarId, (req, resp) => {
    let {id} = req.params
    let {order, nomeCliente, price, status} = req.body

    let pedidoPronto = {
        id: id,
        order: order,
        nomeCliente: nomeCliente,
        price: price,
        status: status 
    }

    listaPedidos[req.pedidoParaAlterar] = pedidoPronto

    return resp.json(pedidoPronto)
})


app.listen(porta)
