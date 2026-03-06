const express = require('express')
const { getAllAdmin,deleteAdmin,updateAdmin } = require('../controller/admin.controller')
const { route } = require('./manager.route')
const uploadImage = require('../middleware/imageUpload')
const routes = express.Router()

routes.get('/get-alladmin',getAllAdmin)
routes.delete('/delete-admin/:id',deleteAdmin)
routes.patch('/update-admin/:id',uploadImage.single('profileImage'),updateAdmin)
module.exports = routes