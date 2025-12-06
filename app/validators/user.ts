import vine from '@vinejs/vine'

export const registerValidator = vine.compile(
    vine.object({
        full_name: vine.string().minLength(3).maxLength(30),
        email: vine.string().email(),
        password: vine.string().minLength(6).confirmed(),
    })
)

export const loginValidator = vine.compile(
    vine.object({
        email: vine.string().email(),
        password: vine.string().minLength(6),
    })
)

export const postValidator = vine.compile(
    vine.object({
        title: vine.string().maxLength(100),
        description: vine.string().maxLength(2000),
    })
)

export const chainValidator = vine.compile(
    vine.object({
        description: vine.string().maxLength(2000),
    })
)