"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.aiController = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _httpStatusCodes = require("http-status-codes");
var _aiService = require("../services/aiService");
var generateBoard = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(req, res, next) {
    var userId, createdBoard, _t;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          userId = req.jwtDecoded._id;
          _context.next = 1;
          return _aiService.aiService.generateBoard(userId, req.body);
        case 1:
          createdBoard = _context.sent;
          res.status(_httpStatusCodes.StatusCodes.CREATED).json(createdBoard);
          _context.next = 3;
          break;
        case 2:
          _context.prev = 2;
          _t = _context["catch"](0);
          next(_t);
        case 3:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[0, 2]]);
  }));
  return function generateBoard(_x, _x2, _x3) {
    return _ref.apply(this, arguments);
  };
}();
var cardAssistant = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(req, res, next) {
    var userId, result, _t2;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          userId = req.jwtDecoded._id;
          _context2.next = 1;
          return _aiService.aiService.cardAssistant(userId, req.body);
        case 1:
          result = _context2.sent;
          res.status(_httpStatusCodes.StatusCodes.OK).json(result);
          _context2.next = 3;
          break;
        case 2:
          _context2.prev = 2;
          _t2 = _context2["catch"](0);
          next(_t2);
        case 3:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[0, 2]]);
  }));
  return function cardAssistant(_x4, _x5, _x6) {
    return _ref2.apply(this, arguments);
  };
}();
var aiController = exports.aiController = {
  generateBoard: generateBoard,
  cardAssistant: cardAssistant
};