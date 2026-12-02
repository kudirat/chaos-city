//express + socket.io + simulation
const path = require('path')
// const fileURLToPath = require('url')
// const __filename = fileURLToPath(import.meta.url)
// const __dirname = path.dirname(__filename)
const express = require('express')
const app = express()
const env = [
    {
        id: "power",
        description: "Power is the ability to influence or control the behavior of people and events. It can be derived from various sources, such as authority, knowledge, wealth, or social status. Power can be used for both positive and negative purposes, and it often comes with responsibilities and ethical considerations.",
        x: 0.51,
        y: 0.48,
        color: "yellow",
        dependsOn: []
    },
    {
        id: "water",
        description: "Water is a vital resource for all living beings. It is essential for life and plays a crucial role in various biological and chemical processes. Access to clean water is a fundamental human right, yet many regions around the world face challenges in ensuring its availability and quality.",
        x: 0.18,
        y: 0.12,
        color: "blue",
        dependsOn: [{id: "power", weight: 1.0}]
    },
    {
        id: "food",
        description: "Food is essential for human survival and well-being. It provides the necessary nutrients for growth, development, and maintenance of the body. Access to nutritious and sufficient food is a basic human need, yet millions of people worldwide suffer from hunger and malnutrition.",
        x: 0.86,
        y: 0.12,
        color: "orange",
        dependsOn: [{id: "power", weight: 1.0}, {id: "water", weight: 0.25}]
    },
    {
        id: "transit",
        description: "Transit is the ability to move or be moved freely and easily. It is a fundamental aspect of modern society, enabling people to access employment, education, healthcare, and other essential services. Access to reliable and affordable transit is a key factor in promoting social equity and economic development.",
        x: 0.15,
        y: 0.53,
        color: "purple",
        dependsOn: [{id: "power", weight: 1.0}]
    },
    {
        id: "home",
        description: "Home is a place of residence and a source of security and comfort. It is a fundamental human need and a cornerstone of social stability. Access to safe and affordable housing is essential for overall well-being and development.",
        x: 0.86,
        y: 0.52,
        color: "brown",
        dependsOn: [{id: "power", weight: 1.0}, {id: "water", weight: 1.00}, {id: "food", weight: 0.25}]
    },
    {
        id: "school",
        description: "School is a place of learning and a source of knowledge and skills. It is a fundamental human need and a cornerstone of social development. Access to quality education is essential for overall well-being and development.",
        x: 0.86,
        y: 0.82,
        color: "pink",
        dependsOn: [{id: "power", weight: 1.0}, {id: "transit", weight: 1.00}, {id: "food", weight: 0.25}]
    },
    {
        id: "work",
        description: "Work is a source of income and a means of contributing to society. It is a fundamental human need and a cornerstone of economic development. Access to decent work is essential for overall well-being and development.",
        x: 0.13,
        y: 0.84,
        color: "green",
        dependsOn: [{id: "power", weight: 1.0}, {id: "transit", weight: 1.00}, {id: "food", weight: 0.25}]
    },
    {
        id: "hospital",
        description: "Hospital is a place of medical care and a source of healing and recovery. It is a fundamental human need and a cornerstone of public health. Access to quality healthcare is essential for overall well-being and development.",
        x: 0.13,
        y: 0.84,
        color: "magenta",
        dependsOn: [{id: "power", weight: 1.0}, {id: "transit", weight: 1.00}, {id: "food", weight: 0.25}]
    },
]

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