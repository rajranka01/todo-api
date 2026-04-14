const express = require('express');
const passport = require('passport');
require('../../config/passport')(); // initialize strategy
const userCtrl = require('../users/user-controller');
const authCtrl = require('../authentication/auth-controller');
const todoCtrl = require('../todos/todo-controller');

const router = express.Router();

router.route('/login')
	.post((...params) => authCtrl.login(...params));

router.route('/register')
	.post((...params) => authCtrl.register(...params));

router.route('/me')
	.get((...params) => authCtrl.checkAuth(...params));

router.route('/users')
	.get(passport.authenticate('jwt', { session: false }), (...params) => userCtrl.list(...params));

router.route('/users/:id')
	.get(passport.authenticate('jwt', { session: false }), (...params) => userCtrl.getById(...params))
	.patch(passport.authenticate('jwt', { session: false }), (...params) => userCtrl.update(...params));

router.route('/todos')
	.get(passport.authenticate('jwt', { session: false }), (...params) => todoCtrl.list(...params))
	.post(passport.authenticate('jwt', { session: false }), (...params) => todoCtrl.create(...params));

router.route('/todos/:id')
	.get(passport.authenticate('jwt', { session: false }), (...params) => todoCtrl.getById(...params))
	.delete(passport.authenticate('jwt', { session: false }), (...params) => todoCtrl.removeById(...params))
	.patch(passport.authenticate('jwt', { session: false }), (...params) => todoCtrl.update(...params));

module.exports = router;