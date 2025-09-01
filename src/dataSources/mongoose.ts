import mongooseDefault from 'mongoose'
import winston from 'winston'

const { connect, connection, disconnect } = mongooseDefault

export const mongoose = {
  run: async () => {
    try {
      await connect(process.env.MONGODB_URI!)
      winston.info('✅ MongoDB connected successfully')
    } catch (error) {
      winston.error('❌ MongoDB connection failed:', error)
      process.exit(1) // optional: exit app if DB connection fails
    }
  },

  stop: async () => {
    try {
      await disconnect()
      winston.info('🛑 MongoDB disconnected')
    } catch (error) {
      winston.error('❌ MongoDB disconnection error:', error)
    }
  }
}
