import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import Customer from '../models/Customer.js'

async function run() {
  const email = process.env.AGENT_EMAIL?.trim().toLowerCase()
  const password = process.env.AGENT_PASSWORD

  if (!email || !password) {
    throw new Error('AGENT_EMAIL and AGENT_PASSWORD must be set before seeding an agent')
  }

  await mongoose.connect(process.env.MONGODB_URI || process.env.MONGO_URI)
  const existing = await Customer.findOne({ email })
  if (existing) {
    if (existing.role !== 'agent') {
      throw new Error('AGENT_EMAIL is already used by a non-agent account')
    }
    console.log('Agent already exists, id:', existing._id)
  } else {
    const hash = await bcrypt.hash(password, 10)
    const agent = await Customer.create({
      name: process.env.AGENT_NAME || 'SwiftParcel Agent',
      email,
      password: hash,
      role: 'agent',
    })
    console.log('Agent created, id:', agent._id)
  }
  await mongoose.disconnect()
}

run().catch(err => { console.error(err); process.exit(1) })
