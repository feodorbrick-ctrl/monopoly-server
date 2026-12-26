const Router = require('../frameworks/router')
const controller = require('./router-utils-content');
const router = new Router()

router.get('/users', controller.getUsers)
router.post('/users', controller.addUser)
router.delete('/users', controller.deleteUser)

router.get('/games', controller.getGames)
router.post('/games', controller.addGame)
router.patch('/games', controller.sendMessage())
router.delete('/games', controller.deleteGame)

module.exports = router