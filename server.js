//express + socket.io + simulation
const express = require('express')
const app = express()
app.use
const server = require('http').createServer(app)
const io = require('socket.io')(server, {cors: {origin:"*"}})

server.listen(3000, () => {
    console.log('server is running like a boss ass bitch on port 3000...')
})

io.on('connect', (socket) => {
console.log('user connected: ' + socket.id)

})