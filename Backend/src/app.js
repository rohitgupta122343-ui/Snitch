
import express from 'express'
import morgan from 'morgan'
import authRouter from './routes/auth.route.js'
import productRouter from './routes/product.route.js'
import cartRouter from './routes/cart.route.js'
import orderRouter from './routes/order.route.js'
import cors from 'cors'
import passport from 'passport'
import cookieParser from 'cookie-parser'
import { Strategy as GoogleStrategy } from 'passport-google-oauth20'
import { config } from './config/config.js'
const app = express()

app.set('trust proxy', 1)

const allowedOrigins = [
  process.env.CLIENT_URL,
  'https://snitch-zeta-nine.vercel.app',
  'http://localhost:5173',
].filter(Boolean)

app.use(express.json())
app.use(cookieParser())
app.use(morgan("dev"))
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true)
    }
    return callback(new Error('Not allowed by CORS'))
  },
  credentials: true
}));

app.use(passport.initialize())

passport.use(new GoogleStrategy({
    clientID: config.GOOGLE_CLIENT_ID,
    clientSecret: config.GOOGLE_CLIENT_SECRECT,
    callbackURL: process.env.GOOGLE_CALLBACK_URL || "https://snitch-yyfu.onrender.com/api/auth/google/callback"
},
    (_, __, profile, done) => {
        return done(null, profile)
    }
))

app.get('/',(req,res)=>{
    res.send('hello')
})

app.use('/api/auth',authRouter)
app.use('/api/products',productRouter)
app.use('/api/cart',cartRouter)
app.use('/api/order',orderRouter)

export default app