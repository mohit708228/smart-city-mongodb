const { MongoClient } = require('mongodb')

const url = "mongodb://localhost:27017"

async function run(){

const client = new MongoClient(url)
await client.connect()

const db = client.db("smartCityDB")
const col = db.collection("sensorData")

await col.deleteMany({})

await col.insertMany([
{ sensor_id: "S101", location: "Downtown", temperature: 36, humidity: 60, status: "warning" },
{ sensor_id: "S102", location: "Uptown", temperature: 28, humidity: 55, status: "active" },
{ sensor_id: "S103", location: "Downtown", temperature: 40, humidity: 70, status: "critical" },
{ sensor_id: "S104", location: "Suburb", temperature: 22, humidity: 50, status: "active" },
{ sensor_id: "S105", location: "Industrial", temperature: 38, humidity: 65, status: "critical" },
{ sensor_id: "S106", location: "Downtown", temperature: 30, humidity: 58, status: "offline" }
])

// 1 abnormal
let a = await col.find({ status: { $ne: "active" } }).toArray()
console.log("Abnormal:", a)

// 2 downtown
let b = await col.find({ location: "Downtown" }).toArray()
console.log("Downtown:", b)

// 3 high temp
let c = await col.find(
{ temperature: { $gt: 35 } },
{ projection: { _id: 0, sensor_id: 1, location: 1, temperature: 1 } }
).toArray()
console.log("High Temp:", c)

// 4 top 5
let d = await col.find().sort({ temperature: -1 }).limit(5).toArray()
console.log("Top 5:", d)

// index
await col.createIndex({ temperature: 1 })
await col.createIndex({ location: 1 })

await client.close()
}

run()