import express from 'express'
import indexRoutes from './routes/index.routes.js'
import employeesRoutes from './routes/employees.routes.js'
import {PORT} from './config.js'

const app=express();

app.use(express.json()) // Permite interpretar las peticiones json, tipo POST
app.use('/api',indexRoutes)
app.use('/api',employeesRoutes)

app.use((req,res,next)=>{ // Manejo de rutas que no existen
    res.status(404).json({message:'Endpoint Not Found'})
})

export default app;