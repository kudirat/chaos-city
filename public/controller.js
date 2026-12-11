const crashButton = document.getElementById('crash-power-btn')
const infoIcon = document.getElementById('info-icon')
const infoPanel = document.getElementById('info-panel')
const infoTableBody = document.getElementById('info-table-body')

socket.on('state', envNodes => {
  makeInfo(envNodes)
})

function makeInfo (envNodes) {
  const rows = envNodes.map(node => {
    const row = document.createElement('tr')
    const dependencies = Array.isArray(node.dependsOn) && node.dependsOn.length > 0
      ? node.dependsOn.map(dependency => `${dependency.id} (weight: ${dependency.weight})`).join(', ')
      : 'None'
    const values = [
      node.id,
      node.description,
      `${node.health}%`,
      dependencies
    ]

    for (const value of values) {
      const cell = document.createElement('td')
      cell.textContent = value
      row.append(cell)
    }

    return row
  })

  infoTableBody.replaceChildren(...rows)
}

crashButton.addEventListener('click', () => {
  socket.emit('crash power')
})

infoIcon.addEventListener('click', () => {
  infoPanel.hidden = !infoPanel.hidden
  infoIcon.setAttribute('aria-expanded', String(!infoPanel.hidden))
})
