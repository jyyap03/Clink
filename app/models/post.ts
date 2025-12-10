import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Post extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number

  @column()
  declare title: string

  @column()
  declare description: string

  @column()
  declare type: 'root' | 'branch' | 'reclink'

  @column()
  declare purpose: 'original' | 'extend' | 'twist' | 'counter' | 'explore' | 'explain'

  @column()
  declare resonateCount: number

  @column()
  declare parentId: number

  @column()
  declare isDeleted: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}