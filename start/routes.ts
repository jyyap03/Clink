/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
import AuthController from '#controllers/auth_controller'
import PostsController from '#controllers/posts_controller'
import ProfilesController from '#controllers/profiles_controller'

// Auth
router.group(() => {
    router.get('/register', [AuthController, 'showRegister'])
    router.post('/register', [AuthController, 'register'])
    router.get('/login', [AuthController, 'showLogin'])
    router.post('/login', [AuthController, 'login'])
}).middleware(middleware.guest())

// Pages
router.group(() => {
    router.get('/', async ({ inertia }) => {return inertia.render('home')})
    router.get('/create-post', [PostsController, 'showCreatePost'])
    router.post('/logout', [AuthController, 'logout']).as('logout')
    router.get('/chain', [PostsController, 'showChain'])
}).middleware(middleware.auth())

// API
router.group(() => {
    router.post('/create-post', [PostsController, 'createPost'])
    router.get('/get-all-post', [PostsController, 'showAllPost'])
    router.post('/resonate', [PostsController, 'resonate'])
    router.post('/create-chain', [PostsController, 'createChain'])
    router.get('/get-username', [ProfilesController, 'getUserName'])
    router.post('/delete-post', [PostsController, 'deletePost'])
}).prefix('/api').middleware(middleware.auth())

