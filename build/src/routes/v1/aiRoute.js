"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.aiRoute = void 0;
var _express = _interopRequireDefault(require("express"));
var _expressRateLimit = _interopRequireDefault(require("express-rate-limit"));
var _aiController = require("../../controllers/aiController");
var _authMiddleware = require("../../middlewares/authMiddleware");
var _aiValidation = require("../../validations/aiValidation");
var Router = _express["default"].Router();
var aiRateLimiter = (0, _expressRateLimit["default"])({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many AI requests, please try again later.'
  }
});
Router.route('/generate-board').post(_authMiddleware.authMiddleware.isAuthorized, aiRateLimiter, _aiValidation.aiValidation.generateBoard, _aiController.aiController.generateBoard);
Router.route('/card-assistant').post(_authMiddleware.authMiddleware.isAuthorized, aiRateLimiter, _aiValidation.aiValidation.cardAssistant, _aiController.aiController.cardAssistant);
var aiRoute = exports.aiRoute = Router;