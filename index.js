const Application = require('./frameworks/application')
const userRouter = require('./router-utils/router-utils-export')
const parseJSON = require('./frameworks/parseJSON')
const parseUrl = require('./frameworks/parseUrl')

const PORT = process.env.PORT || 8080;

const app = new Application()

app.use(parseJSON);
app.use(parseUrl);

app.addRouter(userRouter)

app.listen(PORT, () => console.log(`Listening on ${PORT}!`))
//server starting