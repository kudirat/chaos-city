let nodes = []
const socket = io()

socket.on('state', (incomingNodes) => {
    nodes = incomingNodes
})

function setup() {
    createCanvas(windowWidth, windowHeight)
    textAlign(CENTER, CENTER)
    textSize(32)
}

function draw() {
    background(255)
    noStroke()

    for (const node of nodes) {
        const x = node.x * width
        const y = node.y * height

        fill(20, 100, 140)
        circle(x, y, 24)
        fill(0)
        text(node.id, x, y + 32)
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight)
}
