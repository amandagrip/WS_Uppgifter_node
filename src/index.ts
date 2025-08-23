import express from "express"
import "dotenv/config"

const app = express()
const port: number = 3000

interface User {
    id: number
    name: string
}

app.get("/user", (req, res) => {
    const user: User = {
        id: 1,
        name: "Amanda"
    }

    res.status(201).send({user})
})

app.listen(port, () => {
    console.log(`Listening to port: ${port}`)
})