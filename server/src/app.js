const express=require('express')
const helmet=require('helmet')
const cors=require('cors')
const cookieParser=require('cookie-parser')
const morgan=require('morgan')
const contactRoutes=require('./routes/contactRoutes')
const authRoutes=require('./routes/authRoutes')
const publicRoutes=require('./routes/publicRoutes')
const adminRoutes=require('./routes/adminRoutes')
const errorHandler=require('./middleware/errorHandler')
const notFound=require('./middleware/notFound')
const app=express()

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend API is running successfully!",
    developer: "Syed Faiq Ali"
  });
});

app.use(helmet({contentSecurityPolicy:{directives:{defaultSrc:["'self'"],imgSrc:["'self'",'data:','https://images.unsplash.com'],styleSrc:["'self'","'unsafe-inline'",'https://fonts.googleapis.com'],fontSrc:["'self'",'https://fonts.gstatic.com','data:'],scriptSrc:["'self'"],connectSrc:["'self'",process.env.CLIENT_URL||'http://localhost:5173']}}}))


const allowedOrigins = [
  'http://localhost:5173',
  'https://syed-faiq-portfolio-786.vercel.app',
  'https://syed-faiq-portfolio.vercel.app'
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS: ' + origin));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({limit:'1mb'}))
app.use(express.urlencoded({extended:true,limit:'1mb'}))
app.use(cookieParser())
if(process.env.NODE_ENV!=='production')app.use(morgan('dev'))
app.get('/api/health',(req,res)=>res.json({success:true,message:'Portfolio API is healthy'}))
app.use('/api/contact',contactRoutes)
app.use('/api/auth',authRoutes)
app.use('/api',publicRoutes)
app.use('/api/admin',adminRoutes)
app.use(notFound)
app.use(errorHandler)
module.exports=app
