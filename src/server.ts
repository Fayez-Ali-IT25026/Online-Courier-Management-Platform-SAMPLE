// import app from './app'

import app from "./app.js"

const port = 8000



const server = app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})