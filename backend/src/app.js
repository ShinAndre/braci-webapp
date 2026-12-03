import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js"
import productRoutes from "./routes/products.routes.js"
import orderRoutes from "./routes/orders.routes.js"
import locationRoutes from "./routes/locations.routes.js"
import newsletterRoutes from "./routes/newsletter.routes.js"
import messageRoutes from "./routes/messages.routes.js"
import cookieParser from "cookie-parser"
const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser())
app.use('/api/auth',authRoutes)
app.use("/api/products",productRoutes)
app.use("/api/orders",orderRoutes)
app.use("/api/locations",locationRoutes)
app.use("/api/newsletter",newsletterRoutes)
app.use("/api/messages",messageRoutes)
app.get('/api/health',(req,res) => {
 res.json({status: 'ok'})
})

export default app;