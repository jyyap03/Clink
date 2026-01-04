import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class ProfilesController {
    async getUserName({ auth } : HttpContext) {
        return await User.query().where('id', auth.user!.id).select('id', 'fullName').first()
    }

    async showUserProfile({ params, inertia } : HttpContext) {
        const user = await User.findOrFail(params.id)
        return inertia.render('profile', { user })
    }

    async getUserProfile({} : HttpContext) {

    }
}