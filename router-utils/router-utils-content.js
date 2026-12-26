let {users, gamesData} = require('./router-utils-data')

const getUsers = (req, res) => res.send(users)

const addUser = (req, res) => {
    const userData = req.body

    if (!(userData?.name && userData?.password)) {
        return res.send('You don`t write user name or user password')
    }

    if (users.some(user => user.name === userData.name)) {
        return res.send('User already exists')
    }

    users.push({
        ...userData,
        gameID: null
    })

    return res.send(users)
}

const deleteUser = (req, res) => {
    const userName = req.body.name

    const user = users.find(u => u.name === userName)
    if (!user) {
        return res.send('I can`t delete not existing user')
    }
    users = users.filter(u => u.name !== userName)

    return res.send(users)
}


const getGames = (req, res) => res.send(gamesData)

const addGame = (req, res) => {
    const gameData = req.body

    if (!(gameData?.id && gameData?.lastMessage)) {
        return res.send('You don`t write game id')
    }

    if (gamesData.some(game => game.id === gameData.id)) {
        return res.send('Game already exists')
    }

    gamesData.push({
        ...gameData
    })

    return res.send(gamesData)
}

const sendMessage = (req, res) => {
    const ID = req.body.id
    const message = req.body.message

    const game = gamesData.find(g => g.id === ID)
    if (!game) return res.send(`Game #${ID} not found`)

    game.lastMessage = message
}

const deleteGame = (req, res) => {
    const gameID = req.body.name

    const game = gamesData.find(g => g.id === gameID)
    if (!game) {
        return res.send('I can`t delete not existing game')
    }
    gamesData = gamesData.filter(g => g.id !== gameID)

    return res.send(gamesData)
}


module.exports = {
    getUsers,
    addUser,
    deleteUser,
    getGames,
    addGame,
    sendMessage,
    deleteGame,
}
