import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'posts'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.integer('user_id').notNullable()
      table.string('title').notNullable()
      table.text('description').notNullable()
      table.enum('type', ['root', 'branch', 'reclink']).notNullable()
      table.enum('purpose', ['original', 'extend', 'twist', 'counter', 'explore', 'explain']).notNullable().defaultTo('original')
      table.integer('resonate_count').notNullable().defaultTo(0)
      table.integer('parent_id').notNullable().defaultTo(0)
      table.boolean('is_deleted').notNullable().defaultTo(0)
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}