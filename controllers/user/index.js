const { createUser } = require('./createUser');
const { updateUserPassword } = require('./updateUserPassword');
const { updateUserStatus } = require('./updateUserStatus');
const { deleteUser } = require('./deleteUser');
const { getUserById } = require('./getUserById');
const { updateUserName } = require('./updateUserName');
const { getAllUsers } = require('./getAllUsers');
const { updateUser } = require('./updateUser'); 

module.exports = {
    createUser,
    updateUserPassword,
    updateUserStatus,
    deleteUser,
    getUserById,
    updateUserName,
    getAllUsers,
    updateUser
};