const socket = io('http://localhost:3000/controller.html')

socket.on('connect', (env_nodes) => {
    console.log('connected to server with id: ' + socket.id)
    console.log('initial environmentstate: ', env_nodes)
})

socket.on('state', (env_nodes) => {
    console.log('main page received state from server: ', env_nodes)
})

socket.on('redirect to controller', (url) => {
    window.location.href = url 
})