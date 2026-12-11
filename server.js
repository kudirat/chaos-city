//express + socket.io + simulation
const path = require('path')
//server related variables
const express = require('express')
const app = express()
const server = require('http').createServer(app)
const io = require('socket.io')(server, { cors: { origin: '*' } })
let connectionCnt = 0
//node behavior related variables
const recoveryTime = 5000
const env_nodes = [
  {
    id: 'power',
    description:
      'Power is the ability to influence or control the behavior of people and events. It can be derived from various sources, such as authority, knowledge, wealth, or social status. Power can be used for both positive and negative purposes, and it often comes with responsibilities and ethical considerations.',
    x: 0.51,
    y: 0.48,
    color: [
      { colorOne: '#ffe18d40', colorTwo: '#ffd00040', colorThree: '#fbff7e40' }
    ],
    health: 100,
    dependsOn: [],
    clusterFailureMode: 'shared',
    clusters: [
  { id: 'power - a', x: 0.44, y: 0.44, health: 100 },
  { id: 'power - b', x: 0.51, y: 0.48, health: 100 },
  { id: 'power - c', x: 0.65, y: 0.53, health: 100 }
],
  },
  {
    id: 'water',
    description:
      'Water is a vital resource for all living beings. It is essential for life and plays a crucial role in various biological and chemical processes. Access to clean water is a fundamental human right, yet many regions around the world face challenges in ensuring its availability and quality.',
    x: 0.18,
    y: 0.12,
    color: [
      { colorOne: '#00FFF040', colorTwo: '#29CCC140', colorThree: '#67dfd740' }
    ],
    health: 100,
    dependsOn: [{ id: 'power', weight: 1.0 }],
    clusterFailureMode: 'independent',
    clusters: [
  { id: 'water - a', x: 0.20, y: 0.12, health: 100 },
  { id: 'water - b', x: 0.30, y: 0.20, health: 100 },
  { id: 'water - c', x: 0.25, y: 0.30, health: 100 },
  { id: 'water - d', x: 0.35, y: 0.40, health: 100 }]
  },
  {
    id: 'food',
    description:
      'Food is essential for human survival and well-being. It provides the necessary nutrients for growth, development, and maintenance of the body. Access to nutritious and sufficient food is a basic human need, yet millions of people worldwide suffer from hunger and malnutrition.',
    x: 0.85,
    y: 0.50,
    color: [
      { colorOne: '#fdef4e40', colorTwo: '#ff4d0040', colorThree: '#80130040' }
    ],
    health: 100,
    dependsOn: [
      { id: 'power', weight: 1.0 },
      { id: 'water', weight: 0.25 }
    ],
    clusterFailureMode: 'independent',
    clusters: [
  { id: 'food - a', x: 0.85, y: 0.50, health: 100 },
  { id: 'food - b', x: 0.10, y: 0.60, health: 100 }]
  },
  {
    id: 'transit',
    description:
      'Transit is the ability to move or be moved freely and easily. It is a fundamental aspect of modern society, enabling people to access employment, education, healthcare, and other essential services. Access to reliable and affordable transit is a key factor in promoting social equity and economic development.',
    x: 0.15,
    y: 0.53,
    color: [
      { colorOne: '#dc13eb40', colorTwo: '#f4089240', colorThree: '#D8223340' }
    ],
    health: 100,
    dependsOn: [{ id: 'power', weight: 1.0 }],
    clusterFailureMode: 'independent',
    clusters: [
  { id: 'transit - a', x: 0.50, y: 0.85, health: 100 },
  { id: 'transit - b', x: 0.10, y: 0.50, health: 100 },
  { id: 'transit - c', x: 0.90, y: 0.20, health: 100 }]
  },
  {
    id: 'home',
    description:
      'Home is a place of residence and a source of security and comfort. It is a fundamental human need and a cornerstone of social stability. Access to safe and affordable housing is essential for overall well-being and development.',
    x: 0.50,
    y: 0.10,
    color: [
      { colorOne: '#797D6240', colorTwo: '#F1DCA740', colorThree: '#B5846340' }
    ],
    health: 100,
    dependsOn: [
      { id: 'power', weight: 1.0 },
      { id: 'water', weight: 1.0 },
      { id: 'food', weight: 0.25 }
    ],
    clusterFailureMode: 'independent'
  },
  {
    id: 'school',
    description:
      'School is a place of learning and a source of knowledge and skills. It is a fundamental human need and a cornerstone of social development. Access to quality education is essential for overall well-being and development.',
    x: 0.86,
    y: 0.82,
    color: [
      { colorOne: '#00ffb340', colorTwo: '#003cff40', colorThree: '#000dff40' }
    ],
    health: 100,
    dependsOn: [
      { id: 'power', weight: 1.0 },
      { id: 'transit', weight: 1.0 },
      { id: 'food', weight: 0.25 }
    ],
    clusterFailureMode: 'independent'
  },
  {
    id: 'work',
    description:
      'Work is a source of income and a means of contributing to society. It is a fundamental human need and a cornerstone of economic development. Access to decent work is essential for overall well-being and development.',
    x: 0.13,
    y: 0.84,
    color: [
      { colorOne: '#83ff3b40', colorTwo: '#0dd92c40', colorThree: '#00633340' }
    ],
    health: 100,
    dependsOn: [
      { id: 'power', weight: 1.0 },
      { id: 'transit', weight: 1.0 },
      { id: 'food', weight: 0.25 }
    ],
    clusterFailureMode: 'independent'
  }
  // {
  //     id: "hospital",
  //     description: "Hospital is a place of medical care and a source of healing and recovery. It is a fundamental human need and a cornerstone of public health. Access to quality healthcare is essential for overall well-being and development.",
  //     x: 0.13,
  //     y: 0.84,
  //     color: [{colorOne: "#FFCF01", colorTwo: "#4B6EA7", colorThree: "#004B8D"}],
  //     dependsOn: [{id: "power", weight: 1.0}, {id: "transit", weight: 1.00}, {id: "food", weight: 0.25}]
  // },
]
const nodesById = new Map(env_nodes.map(node => [node.id, node]))
const beatsByFault = {
  power: [['power'], ['water', 'food'], ['transit', 'work'], ['home']],
  water: [['water'], ['food', 'home']],
  transit: [['transit'], ['school', 'work']],
  work: [['work']]
}
const BEAT_GAP = 1200
const activeCascades = new Map()
let nextCascadeId = 0

app.use(express.static(path.join(__dirname, 'public')))
app.use('/audio', express.static(path.join(__dirname, 'audio')))

//set initial page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'))
})

//set city page
app.get('/city', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/city.html'))
})

//set controller page
app.get('/controller', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/controller.html'))
})

server.listen(3000, () => {
  console.log('server is running on port 3000...')
})

io.on('connection', socket => {
  socket.emit('state', env_nodes)
  socket.on('crash node', nodeId => {
    crash_node(nodeId)
  })
})

function crash_node (nodeId) {
  const beats = beatsByFault[nodeId]
  if (!nodesById.has(nodeId) || !beats) {
    console.warn(`Ignoring fault request for unknown node "${nodeId}"`)
    return
  }

  console.log(`Starting "${nodeId}" failure cascade`)
  const cascadeId = nextCascadeId++
  activeCascades.set(cascadeId, new Set())

  beats.forEach((group, groupIndex) => {
    setTimeout(() => {
      const failedNodeIds = activeCascades.get(cascadeId)
      if (!failedNodeIds) {
        return
      }

      for (const id of group) {
        failedNodeIds.add(id)
        console.log(`Node "${id}" has crashed`)
      }
      broadcastCascadeState()
    }, groupIndex * BEAT_GAP)
  })

  setTimeout(() => {
    activeCascades.delete(cascadeId)
    broadcastCascadeState()
    console.log(`"${nodeId}" failure cascade has recovered`)
  }, beats.length * BEAT_GAP + recoveryTime)
}

function broadcastCascadeState () {
  const failedNodeIds = new Set()
  for (const cascadeNodeIds of activeCascades.values()) {
    for (const id of cascadeNodeIds) {
      failedNodeIds.add(id)
    }
  }

  for (const node of env_nodes) {
    node.health = failedNodeIds.has(node.id) ? 0 : 100
    if (Array.isArray(node.clusters)) {
      for (const cluster of node.clusters) {
        cluster.health = node.health
      }
    }
  }
  io.emit('state', env_nodes)
}
