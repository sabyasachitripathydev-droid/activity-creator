'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.createTable('refresh_tokens',{
      id:{
        type:Sequelize.UUID,
        allowNull:false,
        primaryKey:true
      },
      user_id:{
        type:Sequelize.UUID,
        allowNull:false,
        references:{
          key:'id',
          model:'users',
        },
        onDelete:"RESTRICT",
        onUpdate:"RESTRICT"
      },
      hashed_token:{
        type:Sequelize.TEXT,
        allowNull:false
      },
      expires_at:{
        type:Sequelize.DATE,
        allowNull:false
      },
      created_at:{
        type:Sequelize.DATE,
        allowNull:false,
        defaultValue:Sequelize.literal("CURRENT_TIMESTAMP")
      },
      updated_at:Sequelize.DATE,
      deleted_at:Sequelize.DATE
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('refresh_tokens');
  }
};
