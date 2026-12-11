const controllerSocket = io()
const crashButton = document.getElementById('crash-power-btn')
const infoButton = document.getElementById('info-icon')
const infoPanel = document.getElementById('info-panel')

crashButton.addEventListener('click', () => {
  socket.emit('crash power')
})

infoButton.addEventListener('hove')