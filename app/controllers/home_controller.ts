import type { HttpContext } from '@adonisjs/core/http'

export default class HomeController {
    async showHome({ inertia, auth } : HttpContext) {
        await auth.use('web').check()
        const user = auth.use('web').user
        
        return inertia.render('home', { userId: user?.id || null })
    }
}