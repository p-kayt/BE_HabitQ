import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'typeorm';

export class CreateHabitTable1760788398073 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'habit',
        columns: [
          {
            name: 'id',
            type: 'int',
            isGenerated: true,
            generationStrategy: 'increment',
            isPrimary: true,
          },
          {
            name: 'user_id',
            type: 'int',
            isNullable: true,
          },

          {
            name: 'name',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'description',
            type: 'text',
          },
          {
            name: 'xp',
            type: 'int',
            default: 0,
          },
          {
            name: 'status',
            type: 'enum',
            enum: ['ACTIVE', 'INACTIVE', 'CLAIMED'],
          },
          {
            name: 'type',
            type: 'enum',
            enum: ['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'],
          },
          {
            name: 'created_at',
            type: 'DATETIME',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'DATETIME',
            default: 'CURRENT_TIMESTAMP',
            onUpdate: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );

    await queryRunner.createTable(
      new Table({
        name: 'habit_log',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'habit_id',
            type: 'int',
            isNullable: true,
          },
          {
            name: 'user_id',
            type: 'int',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'DATETIME',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );
    //key
    await queryRunner.createForeignKey(
      'habit',
      new TableForeignKey({
        columnNames: ['user_id'],
        referencedTableName: 'user',
        referencedColumnNames: ['id'],
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
        name: 'fk_habit_user',
      }),
    );

    await queryRunner.createForeignKey(
      'habit_log',
      new TableForeignKey({
        columnNames: ['user_id'],
        referencedTableName: 'user',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        name: 'fk_habit_log_user',
      }),
    );

    await queryRunner.createForeignKey(
      'habit_log',
      new TableForeignKey({
        columnNames: ['habit_id'],
        referencedTableName: 'habit',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
        name: 'fk_habit_log_habit',
      }),
    );
    //index
    await queryRunner.createIndex(
      'habit',
      new TableIndex({
        name: 'IDX_HABIT_USER_ID',
        columnNames: ['user_id'],
      }),
    );

    await queryRunner.createIndex(
      'habit_log',
      new TableIndex({
        name: 'IDX_HABIT_LOG_USER_ID',
        columnNames: ['user_id'],
      }),
    );

    await queryRunner.createIndex(
      'habit_log',
      new TableIndex({
        name: 'IDX_HABIT_LOG_HABIT_ID',
        columnNames: ['habit_id'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropIndex('habit_log', 'IDX_HABIT_LOG_HABIT_ID');
    await queryRunner.dropIndex('habit_log', 'IDX_HABIT_LOG_USER_ID');
    await queryRunner.dropIndex('habit', 'IDX_HABIT_USER_ID');

    await queryRunner.dropForeignKey('habit_log', 'fk_habit_log_habit');
    await queryRunner.dropForeignKey('habit_log', 'fk_habit_log_user');
    await queryRunner.dropForeignKey('habit', 'fk_habit_user');

    await queryRunner.dropTable('habit_log', true);
    await queryRunner.dropTable('habit', true);
  }
}
