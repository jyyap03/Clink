import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class ProfilesController {
    async getUserName({ auth } : HttpContext) {
        return await User.query().where('id', auth.user!.id).select('fullName').first()
    }
}