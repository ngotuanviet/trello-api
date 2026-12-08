"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _columnValidation = require("../../validations/columnValidation.js");
var _columnController = require("../../controllers/columnController.js");
var _authMiddleware = require("../../middlewares/authMiddleware.js");
var Router = _express["default"].Router();
Router.route('/').get(_authMiddleware.authMiddleware.isAuthorized, function (req, res) {
  res.send('hello');
}).post(_authMiddleware.authMiddleware.isAuthorized, _columnValidation.columnValidation.createNew, _columnController.columnController.createNew);
Router.route('/:id').put(_authMiddleware.authMiddleware.isAuthorized, _columnValidation.columnValidation.update, _columnController.columnController.update)["delete"](_authMiddleware.authMiddleware.isAuthorized, _columnValidation.columnValidation.deleteColumn, _columnController.columnController.deleteColumn);
var _default = exports["default"] = Router;