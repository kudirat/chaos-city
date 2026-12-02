const socket = io('http://localhost:3000')

socket.on('connect', () => {
    console.log('connected to server with id: ' + socket.id)
})