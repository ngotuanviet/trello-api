"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.invitationController = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _httpStatusCodes = require("http-status-codes");
var _invitationService = require("../services/invitationService");
var createNewBoardInvitation = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(req, res, next) {
    var inviterId, resInvitation, _t;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          // User thực hien request này chinh là Inviter - người đi moi
          inviterId = req.jwtDecoded._id;
          _context.next = 1;
          return _invitationService.invitationService.createNewBoardInvitation(req.body, inviterId);
        case 1:
          resInvitation = _context.sent;
          res.status(_httpStatusCodes.StatusCodes.CREATED).json(resInvitation);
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
  return function createNewBoardInvitation(_x, _x2, _x3) {
    return _ref.apply(this, arguments);
  };
}();
var getInvitations = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(req, res, next) {
    var userId, resInvitation, _t2;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          userId = req.jwtDecoded._id;
          _context2.next = 1;
          return _invitationService.invitationService.getInvitations(userId);
        case 1:
          resInvitation = _context2.sent;
          res.status(_httpStatusCodes.StatusCodes.OK).json(resInvitation);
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
  return function getInvitations(_x4, _x5, _x6) {
    return _ref2.apply(this, arguments);
  };
}();
var updateBoardInvitation = /*#__PURE__*/function () {
  var _ref3 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee3(req, res, next) {
    var userId, invitationId, status, updatedInvitation, _t3;
    return _regenerator["default"].wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          userId = req.jwtDecoded._id;
          invitationId = req.params.invitationId;
          status = req.body.status;
          _context3.next = 1;
          return _invitationService.invitationService.updateBoardInvitation(userId, invitationId, status);
        case 1:
          updatedInvitation = _context3.sent;
          res.status(_httpStatusCodes.StatusCodes.OK).json(updatedInvitation);
          _context3.next = 3;
          break;
        case 2:
          _context3.prev = 2;
          _t3 = _context3["catch"](0);
          next(_t3);
        case 3:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[0, 2]]);
  }));
  return function updateBoardInvitation(_x7, _x8, _x9) {
    return _ref3.apply(this, arguments);
  };
}();
var invitationController = exports.invitationController = {
  createNewBoardInvitation: createNewBoardInvitation,
  getInvitations: getInvitations,
  updateBoardInvitation: updateBoardInvitation
};