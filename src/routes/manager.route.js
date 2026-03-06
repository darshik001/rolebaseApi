const express = require('express')

const { authorizeRoles } = require('../middleware/authorizeRoles ')
const { getAllManeger,deleteManager ,updateManager} = require('../controller/manager.controller')
const uploadImage = require('../middleware/imageUpload')

const routes = express.Router()

routes.get('/get-allmanager',authorizeRoles('admin',"manager"),getAllManeger)
routes.delete('/delete-manager/:id',authorizeRoles("admin"),deleteManager)
routes.patch('/update-manager/:id',authorizeRoles("admin","manager"),uploadImage.single('profileImage'),updateManager)


module.exports = routes