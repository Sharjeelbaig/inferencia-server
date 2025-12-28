import {ChatOllama} from '@langchain/ollama'
import { Hono } from 'hono'
import { cors } from 'hono/cors'


const model = new ChatOllama({model: 'gemma3:270m'})

const app = new Hono()

app.use('*', cors())

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.post('/message', async (c) => {
  const { message } = await c.req.json()
  const response = await model.invoke(message)
  return c.json({ response })
})

export default app