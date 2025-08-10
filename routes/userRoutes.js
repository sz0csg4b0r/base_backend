const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const updatedUserController = require('../controllers/user/updateUser');
const createUserController = require('../controllers/user/createUser');
const deleteUserController = require('../controllers/user/deleteUser');
const getAllUsersController = require('../controllers/user/getAllUsers');
const getUserByIdController = require('../controllers/user/getUserById');
const updateUserPasswordController = require('../controllers/user/updateUserPassword');
const updateUserStatusController = require('../controllers/user/updateUserStatus');
const updateUserNameController = require('../controllers/user/updateUserName');

// CRUD útvonalak
router.get('/', authenticateToken, getAllUsersController.getAllUsers);
router.get('/:id', authenticateToken, getUserByIdController.getUserById);
router.post('/', authenticateToken, createUserController.createUser);
router.put('/:id', authenticateToken, updatedUserController.updateUser);
router.delete('/:id', authenticateToken, deleteUserController.deleteUser);
router.put('/:id/password', authenticateToken, updateUserPasswordController.updateUserPassword);
router.put('/:id/status', authenticateToken, updateUserStatusController.updateUserStatus);
router.put('/:id/username', authenticateToken, updateUserNameController.updateUserName);


module.exports = router;