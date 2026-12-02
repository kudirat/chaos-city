//express + socket.io + simulation
const path = require('path')
// const fileURLToPath = require('url')
// const __filename = fileURLToPath(import.meta.url)
// const __dirname = path.dirname(__filename)
const express = require('express')
const app = express()

app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'))
})
const server = require('http').createServer(app)
const io = require('socket.io')(server, {cors: {origin:"*"}})

server.listen(3000, () => {
    console.log('server is running like a boss ass bitch on port 3000...')
})

io.on('connect', (socket) => {
console.log('user connected: ' + socket.id)

})