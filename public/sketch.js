let nodes = []
const socket = io()

socket.on('state', (incomingNodes) => {
    nodes = incomingNodes
})

function setup() {
    const renderCanvas = createCanvas(windowWidth, windowHeight)
    renderCanvas.parent('city-container')
    textAlign(CENTER, CENTER)
    textSize(16)
}

function draw() {
    const backgroundColor = color('#070D0D')
    background(backgroundColor)
    //if nodes is empty, stop the loop and return
    if (nodes.length === 0 || nodes === undefined) {
        noLoop()
        return
    }

    loop() //keep loop running if nodes is not empty

    noStroke()
    const pulse = 1 + 0.1 * cos(millis() / 400)

    for (const node of nodes) {
        const x = node.x * width
        const y = node.y * height
        const health = constrain(node.health ?? 100, 0, 100) / 100
        const dimming = (1 - health) * 0.8

        fill(lerpColor(color(node.color[0].colorThree), backgroundColor, dimming))
        circle(x, y, 72 * pulse)
        fill(lerpColor(color(node.color[0].colorTwo), backgroundColor, dimming))
        circle(x, y, 48 * pulse)
        fill(lerpColor(color(node.color[0].colorOne), backgroundColor, dimming))
        circle(x, y, 24 * pulse)
        fill(255)

        text(node.id, x, y + 50)
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight)
}
