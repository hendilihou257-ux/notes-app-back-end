const Hapi = require ('@hapi/hapi');
const router = require('./routes');

const init = async () =>{
    const server = Hapi.Server({
        port: 2000,
        host: 'localhost',
        routes: {
            cors:{
                origin:['*'],
            }
        }
    })
    server.route(router);

    await server.start();
    console.log(`Server berjalan pada ${server.info.uri}`);
}

init()