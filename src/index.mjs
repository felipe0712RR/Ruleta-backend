import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import users from './routes/user.router.mjs'
import bet from './routes/bet.router.mjs';
import game from './routes/game.router.mjs';


const app = express();
const PORT = 3000; 


app.use(cors()); 
app.use(express.json()); 


app.use(users)
app.use(bet);
app.use(game);




// 3. Conexión a MongoDB
const MONGO_URI = 'mongodb://127.0.0.1:27017/rouletteDB'; // URL de conexión local

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log(" Conectado exitosamente a MongoDB");
        // Solo si la conexión a la BD es exitosa, levantamos el servidor
        app.listen(PORT, () => {
            console.log(` Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error("Error de conexión a MongoDB:", err);
    });

