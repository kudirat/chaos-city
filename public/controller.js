const controllerSocket = io()
const crashButton = document.getElementById('crash-power-btn')

crashButton.addEventListener('click', () => {
  socket.emit('crash power')
})