import Post from '#models/post'
import Resonate from '#models/resonate'
import Comment from '#models/comment'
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
    await auth.use('web').check()
    const user = auth.use('web').user

    const posts = await Post.query().select('posts.*', 'users.full_name as username').join('users', 'users.id', 'posts.user_id').where('isDeleted', 0).orderBy('created_at', 'desc')

    if (!user) {
      return posts.map((p) => ({
        ...p.serialize(),
        username: p.$extras.username,
        isResonated: false,
      }))
    }

    const resonates = await Resonate.query().where('user_id', user.id)
    const resonateSet = new Set(resonates.map((r) => r.postId))

    return posts.map((p) => ({
      ...p.serialize(),
      username: p.$extras.username,
      isResonated: resonateSet.has(p.id),
    }))
  }

  async getUserPost({ request } : HttpContext) {
    const { userId } = request.only(['userId'])

    const userPost = await Post.query().where('userId', userId).where('isDeleted', false).orderBy('createdAt', 'desc')

    return userPost
  }

  async deletePost({ auth, request }: HttpContext) {
    const userId = auth.user!.id

    const res = request.only(['postId'])

    const realUserId = await Post.query().where('id', res.postId).select('userId').first()

    if (realUserId?.userId === userId) {
      await Post.query().where('id', res.postId).update('isDeleted', 1)
    }
  }

  async editPost({ request }: HttpContext) {
    const res = request.only(['id', 'title', 'description'])

    await Post.query()
      .where('id', res.id)
      .update('title', res.title)
      .update('description', res.description)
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
      const resonateCount = await Post.query().where('id', res.postId).first()

      return { isResonated: true, resonateCount: resonateCount?.resonateCount }
    } else {
      await Post.query().where('id', res.postId).decrement('resonate_count', 1)
      await existing.delete()

      const resonateCount = await Post.query().where('id', res.postId).first()

      return { isResonated: false, resonateCount: resonateCount?.resonateCount }
    }
  }

  async commentPost({ request, response, auth } : HttpContext) {
    const res = request.only(['post_id', 'comment_text', 'comment_type'])
    const userId = auth.user!.id

    await Comment.create({
      content: res.comment_text,
      type: res.comment_type,
      userId: userId,
      postId: res.post_id,
    })

    return response.redirect().toPath(`/chain?postId=${res.post_id}`)
  }

  async getComments({ request } : HttpContext) {
    const res = request.only(['post_id'])

    const comments = await Comment.query()
    .select('comments.*', 'users.full_name as username')
    .join('users', 'users.id', 'comments.user_id')
    .where('postId', res.post_id)
    .orderBy('created_at', 'desc')

    return comments.map((comment) => ({
      ...comment.serialize(),
      username: comment.$extras.username,
    }))
  }

  // Chain feature starts here
  async showCreateChain({ inertia, request }: HttpContext) {
    const postId = Number(request.qs().postId)
    const postTitle = request.qs().postTitle

    return inertia.render('create_chain', { postId: postId, postTitle: postTitle })
  }

  async createChain({ request, response, auth }: HttpContext) {
    const res = await request.validateUsing(chainValidator)

    // get parent id (referred post)
    const data = request.only(['rootPostId', 'rootPostTitle', 'purpose'])

    console.log('id', data.rootPostId)
    console.log('title', data.rootPostTitle)

    const userId = auth.user!.id

    // set this post parent id & update db post
    await Post.create({
      userId: userId,
      title: data.rootPostTitle,
      description: res.description,
      type: 'branch',
      purpose: data.purpose,
      parentId: data.rootPostId,
    })

    return response.redirect('/')
  }

  async showChain({ inertia, request, response, auth }: HttpContext) {
    await auth.use('web').check()
    const user = auth.use('web').user

    const { postId } = request.only(['postId'])

    const root = await Post.query().select('posts.*', 'users.full_name as username').join('users', 'users.id', 'posts.user_id').where('posts.id', postId).where('posts.is_deleted', 0).first()

    if (!root) {
      return response.redirect('/')
    }

    const rootWithUsername = {...root.serialize(), username: root.$extras.username}

    const branch = await Post.query().where('parentId', postId).where('isDeleted', 0)

    let isResonated = false
    if (user) {
      const resonate = await Resonate.query()
                            .where('userId', user.id)
                            .where('postId', root.id)
                            .first()
      isResonated = resonate ? true : false
    }

    return inertia.render('chain', { 
      rootPost: rootWithUsername, 
      branchPost: branch, 
      resonate: isResonated, 
      userId: user?.id || null
    })
  }
}
