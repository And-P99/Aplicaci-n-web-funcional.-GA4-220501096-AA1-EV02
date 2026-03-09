const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const app = express(); 
const { mongoose } = require('./database'); 

/** Configuraciones */

app.set('port', process.env.PORT || 3000); 
app.use(morgan('dev')); 
app.use(express.json()); 
app.use(cors({origin: 'http://localhost:3001'}));

// rutas de nuestro servidor
app.use('/api/usuarios', require('./routes/usuarios.routes'));
app.use('/api/productos', require('./routes/productos.routes'));
app.use('/api/servicios', require('./routes/servicios.routes'));
app.use('/api/auth', require('./routes/auth.routes'));

// Iniciando el servidor
app.listen(app.get('port'), () => {
    console.log('server activo en el puerto', app.get('port'));
}); 