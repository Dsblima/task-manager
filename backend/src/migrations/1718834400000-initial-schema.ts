import { MigrationInterface, QueryRunner, Table, TableForeignKey, TableIndex } from 'typeorm';

export class InitialSchema1718834400000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'users',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true, generationStrategy: 'uuid', isGenerated: true },
          { name: 'name', type: 'varchar', length: '120' },
          { name: 'email', type: 'varchar', length: '255' },
          { name: 'password_hash', type: 'varchar', length: '255' },
          { name: 'image', type: 'varchar', length: '512', isNullable: true },
          { name: 'is_admin', type: 'boolean', default: false },
          { name: 'created_at', type: 'timestamp', default: 'now()' },
          { name: 'updated_at', type: 'timestamp', default: 'now()' },
        ],
        uniques: [{ columnNames: ['email'] }],
      }),
    );

    await queryRunner.createTable(
      new Table({
        name: 'projects',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true, generationStrategy: 'uuid', isGenerated: true },
          { name: 'name', type: 'varchar', length: '160' },
          { name: 'description', type: 'text' },
          { name: 'status', type: 'varchar', length: '32', default: `'created'` },
          { name: 'created_by', type: 'uuid', isNullable: true },
          { name: 'archived_at', type: 'timestamp', isNullable: true },
          { name: 'created_at', type: 'timestamp', default: 'now()' },
          { name: 'updated_at', type: 'timestamp', default: 'now()' },
        ],
      }),
    );

    await queryRunner.createTable(
      new Table({
        name: 'project_members',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true, generationStrategy: 'uuid', isGenerated: true },
          { name: 'project_id', type: 'uuid' },
          { name: 'user_id', type: 'uuid' },
          { name: 'joined_at', type: 'timestamp', default: 'now()' },
          { name: 'created_at', type: 'timestamp', default: 'now()' },
        ],
        uniques: [{ columnNames: ['project_id', 'user_id'] }],
      }),
    );

    await queryRunner.createTable(
      new Table({
        name: 'cards',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true, generationStrategy: 'uuid', isGenerated: true },
          { name: 'title', type: 'varchar', length: '200' },
          { name: 'description', type: 'text' },
          { name: 'estimated_hours', type: 'int', default: 0 },
          { name: 'status', type: 'varchar', length: '32', default: `'created'` },
          { name: 'project_id', type: 'uuid' },
          { name: 'created_by', type: 'uuid' },
          { name: 'assigned_to', type: 'uuid', isNullable: true },
          { name: 'created_at', type: 'timestamp', default: 'now()' },
          { name: 'updated_at', type: 'timestamp', default: 'now()' },
        ],
      }),
    );

    await queryRunner.createTable(
      new Table({
        name: 'comments',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true, generationStrategy: 'uuid', isGenerated: true },
          { name: 'card_id', type: 'uuid' },
          { name: 'author_id', type: 'uuid' },
          { name: 'body', type: 'text' },
          { name: 'created_at', type: 'timestamp', default: 'now()' },
          { name: 'updated_at', type: 'timestamp', default: 'now()' },
        ],
      }),
    );

    await queryRunner.createTable(
      new Table({
        name: 'activity_entries',
        columns: [
          { name: 'id', type: 'uuid', isPrimary: true, generationStrategy: 'uuid', isGenerated: true },
          { name: 'entity_type', type: 'varchar', length: '16' },
          { name: 'entity_id', type: 'uuid' },
          { name: 'actor_id', type: 'uuid' },
          { name: 'type', type: 'varchar', length: '32' },
          { name: 'details', type: 'jsonb', default: `'{}'` },
          { name: 'created_at', type: 'timestamp', default: 'now()' },
        ],
      }),
    );

    await queryRunner.createIndex('users', new TableIndex({ name: 'IDX_users_email', columnNames: ['email'], isUnique: true }));
    await queryRunner.createForeignKeys('projects', [
      new TableForeignKey({ columnNames: ['created_by'], referencedTableName: 'users', referencedColumnNames: ['id'], onDelete: 'SET NULL' }),
    ]);
    await queryRunner.createForeignKeys('project_members', [
      new TableForeignKey({ columnNames: ['project_id'], referencedTableName: 'projects', referencedColumnNames: ['id'], onDelete: 'CASCADE' }),
      new TableForeignKey({ columnNames: ['user_id'], referencedTableName: 'users', referencedColumnNames: ['id'], onDelete: 'CASCADE' }),
    ]);
    await queryRunner.createForeignKeys('cards', [
      new TableForeignKey({ columnNames: ['project_id'], referencedTableName: 'projects', referencedColumnNames: ['id'], onDelete: 'CASCADE' }),
      new TableForeignKey({ columnNames: ['created_by'], referencedTableName: 'users', referencedColumnNames: ['id'], onDelete: 'CASCADE' }),
      new TableForeignKey({ columnNames: ['assigned_to'], referencedTableName: 'users', referencedColumnNames: ['id'], onDelete: 'SET NULL' }),
    ]);
    await queryRunner.createForeignKeys('comments', [
      new TableForeignKey({ columnNames: ['card_id'], referencedTableName: 'cards', referencedColumnNames: ['id'], onDelete: 'CASCADE' }),
      new TableForeignKey({ columnNames: ['author_id'], referencedTableName: 'users', referencedColumnNames: ['id'], onDelete: 'CASCADE' }),
    ]);
    await queryRunner.createForeignKeys('activity_entries', [
      new TableForeignKey({ columnNames: ['entity_id'], referencedTableName: 'cards', referencedColumnNames: ['id'], onDelete: 'CASCADE' }),
      new TableForeignKey({ columnNames: ['actor_id'], referencedTableName: 'users', referencedColumnNames: ['id'], onDelete: 'CASCADE' }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('activity_entries');
    await queryRunner.dropTable('comments');
    await queryRunner.dropTable('cards');
    await queryRunner.dropTable('project_members');
    await queryRunner.dropTable('projects');
    await queryRunner.dropTable('users');
  }
}
