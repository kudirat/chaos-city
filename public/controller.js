const socket = io('http://localhost:3000')

socket.on('connect', () => {
    console.log('connected to server with id: ' + socket.id)
})

socket.on('state', (env_nodes) => {
    console.log('received state from server: ', env_nodes)
})