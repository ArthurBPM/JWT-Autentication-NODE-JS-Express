import { MigrationInterface, QueryRunner } from "typeorm";

export class Default1754408501509 implements MigrationInterface {
    name = 'Default1754408501509'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\`
            ADD \`roles\` varchar(255) NOT NULL DEFAULT 'USER'
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE \`users\` DROP COLUMN \`roles\`
        `);
    }

}
