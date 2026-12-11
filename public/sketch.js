let nodes = []
let failureSound
const socket = io()
const isControllerPage = document.getElementById('crash-power-btn') !== null
let receivedInitialState = false
let failureActive = false
let pendingFailureSound = false

socket.on('state', (incomingNodes) => {
    const hasFailure = incomingNodes.some(node => node.health < 100)
    const shouldPlayFailureSound =
        !isControllerPage && receivedInitialState && hasFailure && !failureActive

    nodes = incomingNodes
    failureActive = hasFailure
    receivedInitialState = true
    updateHealthPanel(incomingNodes)

    if (shouldPlayFailureSound) {
        if (failureSound) {
            failureSound.play()
        } else {
            pendingFailureSound = true
        }
    }
})

function updateHealthPanel(incomingNodes) {
    const body = document.getElementById('health-panel-body')
    if (!body) {
        return
    }

    const rows = []
    for (const node of incomingNodes) {
        const clusters = Array.isArray(node.clusters) ? node.clusters : []
        rows.push(createHealthRow(node.id, node.health, clusters.length))

        for (const cluster of clusters) {
            const health = node.clusterFailureMode === 'shared'
                ? node.health
                : cluster.health ?? node.health
            rows.push(createHealthRow(`- ${cluster.id}`, health, '-'))
            rows[rows.length - 1].classList.add('cluster-row')
        }
    }

    body.replaceChildren(...rows)
}

function createHealthRow(label, health, clusterCount) {
    const row = document.createElement('tr')
    for (const value of [label, `${health ?? 100}%`, clusterCount]) {
        const cell = document.createElement('td')
        cell.textContent = value
        row.append(cell)
    }
    return row
}

function setup() {
    const renderCanvas = createCanvas(windowWidth, windowHeight)
    renderCanvas.parent('city-container')
    textAlign(CENTER, CENTER)
    textSize(16)
    loadFailureSound()
}

async function loadFailureSound() {
    failureSound = await loadSound('/audio/freesound_community-explosion-42132.mp3')
    if (pendingFailureSound && !isControllerPage) {
        failureSound.play()
        pendingFailureSound = false
    }
}

function draw() {
    const backgroundColor = color('#070D0D')
    background(backgroundColor)
    if (!nodes || nodes.length === 0) {
        return
    }

    noStroke()
    const pulse = 1 + 0.1 * cos(millis() / 400)

    for (const node of nodes){
    const locations = node.clusters ?? [
        {id: 'main', x: node.x, y: node.y, health: node.health}
    ]

    for (const cluster of locations) {
        const x = cluster.x * width
        const y = cluster.y * height
        const rawHealth =
            node.clusterFailureMode === 'shared' ? node.health : cluster.health
        const health = constrain(rawHealth ?? 100, 0, 100) / 100
        const dimming = (1 - health) * 0.8
        fill(lerpColor(color(node.color[0].colorThree), backgroundColor, dimming))
        circle(x, y, 400 * pulse)
        fill(lerpColor(color(node.color[0].colorTwo), backgroundColor, dimming))
        circle(x, y, 300 * pulse)
        fill(lerpColor(color(node.color[0].colorOne), backgroundColor, dimming))
        circle(x, y, 100 * pulse)
        fill(255)

        text(node.id, x, y + 50)
    }
}
}
function windowResized() {
    resizeCanvas(windowWidth, windowHeight)
}

function mousePressed() {
    userStartAudio()
}