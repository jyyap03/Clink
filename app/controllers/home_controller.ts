import type { HttpContext } from '@adonisjs/core/http'

export default class HomeController {
    async showHome({ inertia, auth } : HttpContext) {
        const userId = auth.user!.id
        return inertia.render('home', { userId: userId })
    }
}