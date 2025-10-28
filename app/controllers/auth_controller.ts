import type { HttpContext } from '@adonisjs/core/http'
import hash from '@adonisjs/core/services/hash'
import User from '#models/user'
import { registerValidator, loginValidator } from '#validators/user'

export default class AuthController {
    public async showRegister({ inertia } : HttpContext){
        return inertia.render('auth/register')
    }

    public async register({ request, response, inertia } : HttpContext){
        const data = await request.validateUsing(registerValidator)
        const existing = await User.findBy('email', data.email)

        if(existing){
            return inertia.render('auth/register', {
                errors: { email: 'Email already registered' }
            })
        }

        await User.create(data)
        return response.redirect('/login')
    }

    public async showLogin({ inertia } : HttpContext){
        return inertia.render('auth/login')
    }

    public async login({ request, response, auth, inertia } : HttpContext){
        const data = await request.validateUsing(loginValidator)

        const user = await User.findBy('email', data.email)

        if(!user){
            return inertia.render('auth/login', {
                errors: { password: 'Invalid email or password' }
            })
        }

        const password_valid = await hash.verify(user.password, data.password)

        if(!password_valid){
            return inertia.render('auth/login', {
                errors: { password: 'Invalid email or password' }
            })
        }

        await auth.use('web').login(user)

        return response.redirect('/')
    }

    public async logout({ auth, response } : HttpContext){
        await auth.use('web').logout()
        return response.redirect('/login')
    }
}