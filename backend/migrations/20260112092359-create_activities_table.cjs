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
    await queryInterface.createTable('activities',{
      id:{
        type:Sequelize.UUID,
        allowNull:false,
        primaryKey:true
      },
      user_id:{
        type:Sequelize.UUID,
        allowNull:false,
        references:{
          model:"users",
          key:"id"
        },
        onDelete:"RESTRICT",
        onUpdate:"RESTRICT"
      },
      heading:{
        type:Sequelize.STRING,
        allowNull:false
      },
      content:{
        type:Sequelize.TEXT,
        allowNull:false
      },
      created_at:{
        type:Sequelize.DATE,
        allowNull:false,
        defaultValue:Sequelize.literal('CURRENT_TIMESTAMP')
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
    await queryInterface.dropTable('activities');
  }
};
