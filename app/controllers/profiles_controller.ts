import User from '#models/user'
import Connection from '#models/connection'
import type { HttpContext } from '@adonisjs/core/http'

export default class ProfilesController {
    async getUserName({ auth } : HttpContext) {
        if(!auth.user) return null

        return await User.query().where('id', auth.user.id).select('id', 'fullName').first()
    }

    async showUserProfile({ auth, params, inertia } : HttpContext) {
        const user = await User.findOrFail(params.id)

        await auth.use('web').check()
        const user2 = auth.use('web').user
        const loggedInUser = user2?.id || null

        return inertia.render('profile', { user, loggedInUser })
    }

    async connectUser({ request } : HttpContext) {
        const { requesterId, receivedId } = request.only(['requesterId', 'receivedId'])
        if(requesterId === receivedId) {
            return
        }

        if(await Connection.query().where('requester_id', requesterId).andWhere('receiver_id', receivedId).first()) {
            return
        }

        await Connection.create({
            requester_id: requesterId,
            receiver_id: receivedId,
            status: 'pending',
        })
    }

    async getConnectionStatus({ request } : HttpContext) {
        const { requesterId, receivedId, currentStatus } = request.only(['requesterId', 'receivedId', 'currentStatus'])

        if(currentStatus === 'pending') {
            await Connection.query()
            .where('requester_id', requesterId)
            .andWhere('receiver_id', receivedId)
            .delete()

            return 'no_connection'
        }

        // Need do accepted connection functionality later

        const connection = await Connection.query()
        .where('requester_id', requesterId)
        .andWhere('receiver_id', receivedId)
        .first()

        if (connection) {
            return connection.status
        } else {
            return 'no_connection'
        }
    }
}
