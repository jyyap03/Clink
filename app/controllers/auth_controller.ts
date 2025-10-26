import type { HttpContext } from '@adonisjs/core/http'
import hash from '@adonisjs/core/services/hash'
import User from '#models/user'

export default class AuthController {
    async showRegister({ inertia } : HttpContext){
        return inertia.render('auth/register')
    }

    async register({ request, response } : HttpContext){
        const full_name = request.input('full_name')
        const email = request.input('email')
        const password = request.input('password')

        await User.create({
            fullName: full_name,
            email: email,
            password: password,
        })

        return response.redirect('/')
    }

    async showLogin({ inertia } : HttpContext){
        return inertia.render('auth/login')
    }

    async login({ request, response, auth } : HttpContext){
        const email = request.input('email')
        const password = request.input('password')
        console.log('pw:', password)

        const user = await User.findByOrFail('email', email)

        if(!user){
            return response.redirect().back()
        }

        const password_valid = await hash.verify(user.password, password)

        console.log('User:', user)
        console.log('Password valid:', password_valid)

        if(!password_valid){
            return response.redirect().back()
        }

        await auth.use('web').login(user)

        return response.redirect('/')
    }
}