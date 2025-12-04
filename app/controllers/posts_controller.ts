import Post from '#models/post'
import Resonate from '#models/resonate'
import { postValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class PostsController {
  async showCreatePost({ inertia }: HttpContext) {
    return inertia.render('create_post')
  }

  async createPost({ request, auth, response }: HttpContext) {
    const res = await request.validateUsing(postValidator)

    await Post.create({
      userId: auth.user!.id,
      title: res.title,
      description: res.description,
    })

    return response.redirect('/')
  }

  async showAllPost({}: HttpContext) {
    return await Post.query().select('*').orderBy('created_at', 'desc')
  }

  async resonate({ request, auth }: HttpContext) {
    const res = request.only(['postId'])
    const userId = auth.user!.id

    const existing = await Resonate.query()
      .where('user_id', userId)
      .where('post_id', res.postId)
      .first()

    if (!existing) {
      await Resonate.create({
        userId: userId,
        postId: res.postId,
      })

      await Post.query().where('id', res.postId).increment('resonate_count', 1)
    } else {
      await Post.query().where('id', res.postId).decrement('resonate_count', 1)
      await Resonate.query().where('user_id', userId).where('post_id', res.postId).delete()
    }
  }

  // Connect feature starts here
  async showConnect({ inertia } : HttpContext) {
    return inertia.render('connect')
  }

  async createConnect({ request } : HttpContext) {
    const res = await request.validateUsing(postValidator)

    // get parent id (referred post)
    // set this post parent id & update db post
  }
}
