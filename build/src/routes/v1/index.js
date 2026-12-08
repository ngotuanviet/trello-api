"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.APIs_V1 = void 0;
var _express = _interopRequireDefault(require("express"));
var _httpStatusCodes = require("http-status-codes");
var _boardRoute = require("./boardRoute.js");
var _columnRoute = _interopRequireDefault(require("./columnRoute.js"));
var _cardRoute = _interopRequireDefault(require("./cardRoute.js"));
var _userRoute = _interopRequireDefault(require("./userRoute.js"));
var _invitationRoute = _interopRequireDefault(require("./invitationRoute.js"));
var _aiRoute = require("./aiRoute.js");
var Router = _express["default"].Router();
Router.get('/status', function (req, res) {
  res.status(_httpStatusCodes.StatusCodes.OK).send({
    message: 'APIs V1 are ready to use'
  });
});
Router.use('/boards', _boardRoute.boardRoute);
Router.use('/columns', _columnRoute["default"]);
Router.use('/cards', _cardRoute["default"]);
Router.use('/users', _userRoute["default"]);
Router.use('/invitations', _invitationRoute["default"]);
Router.use('/ai', _aiRoute.aiRoute);
var APIs_V1 = exports.APIs_V1 = Router;