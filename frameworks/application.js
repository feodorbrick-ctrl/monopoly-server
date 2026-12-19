const EventEmitter = require('events')
const http = require('http')

module.exports = class Application {
    constructor() {
        this.middlewares = []
        this.emitter = new EventEmitter()
        this.server = this._createServer()
    }

    listen(port, callback) {
        this.server.listen(port, callback)
    }

    use(middleware) {
        this.middlewares.push(middleware)
    }

    addRouter(router) {
        Object.keys(router.endpoints).forEach(path => {
            const endpoint = router.endpoints[path]
            Object.keys(endpoint).forEach(method => {
                this.emitter.on(this._getRouterMask(path, method), (req, res) => {
                    const handler = endpoint[method]
                    handler(req, res)
                })
            })

        })
    }

    _createServer() {
        return http.createServer((req, res) => {
            let message = ''
            req.on('data', data => {
                message += data
            })
            req.on('end', () => {
                if (message) req.body = JSON.parse(message)

                this.middlewares.forEach(middleware => middleware(req, res))

                const emitted = this.emitter.emit(this._getRouterMask(req.url, req.method), req, res)

                if (!emitted) res.end('you want to go to not exiting path')
            })
        })
    }

    _getRouterMask(path, method) {
        return `${path}:${method}`
    }
}