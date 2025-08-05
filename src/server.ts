import 'express-async-errors'
import express from 'express';
import { AppDataSource } from './data-source';
import routes from './routes';
import { errorMiddleware } from './middlewares/ErrorMiddleware';

//Aguarda Criação do banco de dados e conecta a aplicação
AppDataSource.initialize().then(() => {

    const app = express()

    app.use(express.json());

    app.use(routes);

    app.use(errorMiddleware);

    return app.listen(3000, () =>{
        console.log("rodando")
    })

})