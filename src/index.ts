import express from 'express';
import dotenv =require('dotenv');
dotenv.config();
dotenv.config({
  path:'./.env'
})




const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (_req, res) => {
  res.send('Hello, TypeScript backend!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
