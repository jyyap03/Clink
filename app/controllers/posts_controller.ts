import Post from '#models/post'
import Resonate from '#models/resonate'
import { chainValidator, postValidator } from '#validators/user'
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
      type: 'root',
    })

    return response.redirect('/')
  }

  async showAllPost({ auth }: HttpContext) {
    const userId = auth.user!.id

    const posts = await Post.query().select('*').where('type', 'root').where('isDeleted', 0).orderBy('created_at', 'desc')
    const resonates = await Resonate.query().where('user_id', userId)

    const resonateSet = new Set(resonates.map(r => r.postId))

    return posts.map(p => ({
      ...p.serialize(),
      isResonated: resonateSet.has(p.id)
    }))
  }

  async deletePost({ auth, request, response } : HttpContext) {
    const userId = auth.user!.id

    const res = request.only(['postId'])

    const realUserId = await Post.query().where('id', res.postId).select('userId').first()

    if(realUserId?.userId === userId) {
      await Post.query().where('id', res.postId).update('isDeleted', 1)
    }

    return response.redirect().back()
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

      return { isResonated: true }

    } else {
      await Post.query().where('id', res.postId).decrement('resonate_count', 1)
      await Resonate.query().where('user_id', userId).where('post_id', res.postId).delete()

      return { isResonated: false }
    }
  }

  // Chain feature starts here
  async showChain({ inertia, request } : HttpContext) {
    const postId = Number(request.qs().postId)
    const postTitle = request.qs().postTitle

    return inertia.render('chain', { postId: postId, postTitle: postTitle })
  }

  async createChain({ request, response, auth } : HttpContext) {
    const res = await request.validateUsing(chainValidator)

    // get parent id (referred post)
    const data = request.only(['rootPostId', 'rootPostTitle'])

    console.log('id', data.rootPostId)
    console.log('title', data.rootPostTitle)

    const userId = auth.user!.id

    // set this post parent id & update db post
    await Post.create({
      userId: userId,
      title: data.rootPostTitle,
      description: res.description,
      type: 'branch', 
      parentId: data.rootPostId,
    })

    return response.redirect('/')
  }
}
