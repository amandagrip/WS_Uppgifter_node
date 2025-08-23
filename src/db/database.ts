import { MongoClient, ServerApiVersion } from 'mongodb';

const uri: string | undefined = process.env.DB_CONNECTION_STRING
const dbName: string | undefined = process.env.DB_NAME

if (!uri || !dbName) {
  throw new Error('Saknar DB_CONNECTION_STRING eller DB_NAME i .env-filen');
}

const client = new MongoClient (uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
})

let isConnected = false 