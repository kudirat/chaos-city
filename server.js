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
      { colorOne: '#ffe18d', colorTwo: '#60ccc2', colorThree: '#0f776d' }
    ],
    health: 100,
    dependsOn: []
  },
  {
    id: 'water',
    description:
      'Water is a vital resource for all living beings. It is essential for life and plays a crucial role in various biological and chemical processes. Access to clean water is a fundamental human right, yet many regions around the world face challenges in ensuring its availability and quality.',
    x: 0.18,
    y: 0.12,
    color: [
      { colorOne: '#00FFF0', colorTwo: '#29CCC1', colorThree: '#3D6663' }
    ],
    health: 100,
    dependsOn: [{ id: 'power', weight: 1.0 }]
  },
  {
    id: 'food',
    description:
      'Food is essential for human survival and well-being. It provides the necessary nutrients for growth, development, and maintenance of the body. Access to nutritious and sufficient food is a basic human need, yet millions of people worldwide suffer from hunger and malnutrition.',
    x: 0.86,
    y: 0.12,
    color: [
      { colorOne: '#fdef4e', colorTwo: '#ffd152', colorThree: '#fe5234' }
    ],
    health: 100,
    dependsOn: [
      { id: 'power', weight: 1.0 },
      { id: 'water', weight: 0.25 }
    ]
  },
  {
    id: 'transit',
    description:
      'Transit is the ability to move or be moved freely and easily. It is a fundamental aspect of modern society, enabling people to access employment, education, healthcare, and other essential services. Access to reliable and affordable transit is a key factor in promoting social equity and economic development.',
    x: 0.15,
    y: 0.53,
    color: [
      { colorOne: '#9A38A1', colorTwo: '#009952', colorThree: '#D82233' }
    ],
    health: 100,
    dependsOn: [{ id: 'power', weight: 1.0 }]
  },
  {
    id: 'home',
    description:
      'Home is a place of residence and a source of security and comfort. It is a fundamental human need and a cornerstone of social stability. Access to safe and affordable housing is essential for overall well-being and development.',
    x: 0.86,
    y: 0.52,
    color: [
      { colorOne: '#797D62', colorTwo: '#F1DCA7', colorThree: '#B58463' }
    ],
    health: 100,
    dependsOn: [
      { id: 'power', weight: 1.0 },
      { id: 'water', weight: 1.0 },
      { id: 'food', weight: 0.25 }
    ]
  },
  {
    id: 'school',
    description:
      'School is a place of learning and a source of knowledge and skills. It is a fundamental human need and a cornerstone of social development. Access to quality education is essential for overall well-being and development.',
    x: 0.86,
    y: 0.82,
    color: [
      { colorOne: '#0066CC', colorTwo: '#FFA500', colorThree: '#FF0F0F' }
    ],
    health: 100,
    dependsOn: [
      { id: 'power', weight: 1.0 },
      { id: 'transit', weight: 1.0 },
      { id: 'food', weight: 0.25 }
    ]
  },
  {
    id: 'work',
    description:
      'Work is a source of income and a means of contributing to society. It is a fundamental human need and a cornerstone of economic development. Access to decent work is essential for overall well-being and development.',
    x: 0.13,
    y: 0.84,
    color: [
      { colorOne: '#ffcc3b', colorTwo: '#d9750d', colorThree: '#196ea9' }
    ],
    health: 100,
    dependsOn: [
      { id: 'power', weight: 1.0 },
      { id: 'transit', weight: 1.0 },
      { id: 'food', weight: 0.25 }
    ]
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
const beats = [['power'], ['water', 'food'], ['transit', 'work'], ['home']]
let BEAT_GAP = 1200
let isCascade = false
const timingGap = 1600 //time between beats

//controller variables

const infoIcon = document.getElementById('info-icon')
const infoPanel = document.getElementById('info-panel')

infoIcon.addEventListener('mouseenter', () => {
  elementToPopup.style.display = 'block'
})

infoIcon.addEventListener('mouseleave', () => {
  elementToPopup.style.display = 'none'
})

// city variables
const healthIcon = document.getElementById('health-icon')
const healthPanel = document.getElementById('health-panel')

healthIcon.addEventListener('mouseenter', () => {
  elementToPopup.style.display = 'block'
})

healthIcon.addEventListener('mouseleave', () => {
  elementToPopup.style.display = 'none'
})

app.use(express.static(path.join(__dirname, 'public')))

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

  
    console.log(env_nodes)
    const initial_state = socket.emit('state', env_nodes)
    console.log('initial environment state: ', env_nodes)


  // setTimeout(() => {
  //     crash_node()
  // }, 5000)
})

function crash_node () {
  if (isCascade) {
    console.log('we are cascading')
    return
  }
  console.log('we are not cascading. Triggering cascade...')
  isCascade = true

  beats.forEach((group, groupIndex) => {
    const groupDelay = groupIndex * BEAT_GAP
    setTimeout(() => {
      for (const node of env_nodes) {
        if (group.includes(node.id)) {
          node.health = 0
          console.log('node ' + node.id + ' has crashed')
        }
      }
      io.emit('state', env_nodes)
    }, groupDelay)
  })

  const resetDelay = beats.length * BEAT_GAP + recoveryTime

  setTimeout(() => {
    for (const node of env_nodes) {
      node.health = 100
      console.log('node ' + node.id + ' has recovered')
    }
    io.emit('state', env_nodes)
    isCascade = false
  }, resetDelay)
}
