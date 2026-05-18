'use strict';

const bcrypt =
  require('bcryptjs');

module.exports = {

  async up(queryInterface) {

    const hashedPassword = await bcrypt.hash('Admin@123', 10);

    await queryInterface.bulkInsert(
      'users',
      [
        {
          name: 'Admin',
          email: 'admin@test.com',
          password: hashedPassword,
          role: 'admin',
          designation: 'System Administrator',
          mobileNumber: '9999999999',
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ]
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete(
      'users',
      {
        email: 'admin@test.com'
      }
    );
  }
};