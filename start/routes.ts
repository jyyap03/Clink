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
import HomeController from '#controllers/home_controller'

// Auth
router.group(() => {
    router.get('/register', [AuthController, 'showRegister'])
    router.post('/register', [AuthController, 'register'])
    router.get('/login', [AuthController, 'showLogin'])
    router.post('/login', [AuthController, 'login'])
}).middleware(middleware.guest())

// Public Pages
router.group(() => {
    router.get('/', [HomeController, 'showHome'])
    router.get('/chain', [PostsController, 'showChain'])
    router.get('/profile/:id', [ProfilesController, 'showUserProfile'])

    // API Routes
    router.group(() => {
        router.get('/get-all-post', [PostsController, 'showAllPost'])
        router.get('/get-comments', [PostsController, 'getComments'])
        router.get('/get-user-post', [PostsController, 'getUserPost'])
    }).prefix('/api')
})

// Logged in User Pages
router.group(() => {
    router.get('/create-post', [PostsController, 'showCreatePost'])
    router.post('/logout', [AuthController, 'logout']).as('logout')
    router.get('/create-chain', [PostsController, 'showCreateChain'])
    
    // API Routes
    router.group(() => {
        router.post('/create-post', [PostsController, 'createPost'])
        
        router.post('/resonate', [PostsController, 'resonate'])
        router.post('/create-chain', [PostsController, 'createChain'])
        router.get('/get-username', [ProfilesController, 'getUserName'])
        router.post('/delete-post', [PostsController, 'deletePost'])
        router.post('/edit-post', [PostsController, 'editPost'])
        router.post('/comment-post', [PostsController, 'commentPost'])
        router.post('/connect-user', [ProfilesController, 'connectUser'])
        router.get('/get-connection-status', [ProfilesController, 'getConnectionStatus'])
    }).prefix('/api')
}).middleware(middleware.auth())


