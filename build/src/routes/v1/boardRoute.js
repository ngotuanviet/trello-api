"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.boardRoute = void 0;
var _express = _interopRequireDefault(require("express"));
var _httpStatusCodes = require("http-status-codes");
var _boardValidation = require("../../validations/boardValidation.js");
var _boardController = require("../../controllers/boardController.js");
var _authMiddleware = require("../../middlewares/authMiddleware.js");
var Router = _express["default"].Router();
Router.route('/').get(_authMiddleware.authMiddleware.isAuthorized, _boardController.boardController.getBoards).post(_authMiddleware.authMiddleware.isAuthorized, _boardValidation.boardValidation.createNew, _boardController.boardController.createNew);
Router.route('/supports/moving_card').put(_authMiddleware.authMiddleware.isAuthorized, _boardValidation.boardValidation.moveCardToDifferentColumns, _boardController.boardController.moveCardToDifferentColumns);
Router.route('/:id').get(_authMiddleware.authMiddleware.isAuthorized, _boardController.boardController.getDetail).put(_authMiddleware.authMiddleware.isAuthorized, _boardValidation.boardValidation.update, _boardController.boardController.update)["delete"](_authMiddleware.authMiddleware.isAuthorized, _boardValidation.boardValidation.deleteBoardColumnIds, _boardController.boardController.update);
var boardRoute = exports.boardRoute = Router;