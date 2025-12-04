    const bcrypt = require('bcryptjs');
    const {PrismaClient} = require('@prisma/client');
    const prisma = new PrismaClient();
    const jwt=require('jsonwebtoken');
    const authService = {
        async register(data){
            const usuario = await prisma.usuario.create({
                data: {
                    nombre,
                    email,
                    password: datoencriptado
                }
            });


        },
        async login(data) {
            const {email, password} = data;//=>1234
            const usuarioEncontrado= await prisma.usuario.findUnique({
                where:{email}
            }); //selecr * from usuario where=> nombre,email,password=>
            const desencriptado = await bcrypt.compare(password, usuarioEncontrado.password);
            if(desencriptado){
                return "credenciales incorrectas"
            }
            else{
                const token=jwt.sign({

                },
                {

                })
            }
        }
    };
    module.exports = authService;