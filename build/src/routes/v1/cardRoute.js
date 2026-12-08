"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _cardValidation = require("../../validations/cardValidation.js");
var _cardController = require("../../controllers/cardController.js");
var _authMiddleware = require("../../middlewares/authMiddleware.js");
var _multerUploadMiddleware = require("../../middlewares/multerUploadMiddleware.js");
var Router = _express["default"].Router();
Router.route('/').post(_authMiddleware.authMiddleware.isAuthorized, _cardValidation.cardValidation.createNew, _cardController.cardController.createNew);
Router.route('/:id').put(_authMiddleware.authMiddleware.isAuthorized, _multerUploadMiddleware.multerUploadMiddleware.upload.single('cardCover'), _cardValidation.cardValidation.update, _cardController.cardController.update);
var _default = exports["default"] = Router;