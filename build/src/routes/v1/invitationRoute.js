"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _invitationController = require("../../controllers/invitationController");
var _authMiddleware = require("../../middlewares/authMiddleware");
var _invitationValidation = require("../../validations/invitationValidation");
var Router = _express["default"].Router();
Router.route('/board').post(_authMiddleware.authMiddleware.isAuthorized, _invitationValidation.invitationValidation.createNewBoardInvitation, _invitationController.invitationController.createNewBoardInvitation);
// của user hiện tại
Router.route('/').get(_authMiddleware.authMiddleware.isAuthorized, _invitationController.invitationController.getInvitations);
Router.route('/board/:invitationId').put(_authMiddleware.authMiddleware.isAuthorized, _invitationController.invitationController.updateBoardInvitation);
var _default = exports["default"] = Router;