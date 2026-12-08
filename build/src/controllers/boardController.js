"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.boardController = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _httpStatusCodes = require("http-status-codes");
var _broadService = require("../services/broadService.js");
var createNew = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(req, res, next) {
    var userId, createBoard, _t;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          userId = req.jwtDecoded._id;
          _context.next = 1;
          return _broadService.boardService.createNew(userId, req.body);
        case 1:
          createBoard = _context.sent;
          res.status(_httpStatusCodes.StatusCodes.CREATED).send({
            createBoard: createBoard
          });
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
  return function createNew(_x, _x2, _x3) {
    return _ref.apply(this, arguments);
  };
}();
var getDetail = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(req, res, next) {
    var id, userId, board, _t2;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          id = req.params.id;
          userId = req.jwtDecoded._id;
          _context2.next = 1;
          return _broadService.boardService.getDetail(userId, id);
        case 1:
          board = _context2.sent;
          res.status(_httpStatusCodes.StatusCodes.OK).send({
            board: board
          });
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
  return function getDetail(_x4, _x5, _x6) {
    return _ref2.apply(this, arguments);
  };
}();
var update = /*#__PURE__*/function () {
  var _ref3 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee3(req, res, next) {
    var id, updatedBoard, _t3;
    return _regenerator["default"].wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          id = req.params.id;
          _context3.prev = 1;
          _context3.next = 2;
          return _broadService.boardService.update(id, req.body);
        case 2:
          updatedBoard = _context3.sent;
          res.status(_httpStatusCodes.StatusCodes.OK).send({
            updatedBoard: updatedBoard
          });
          _context3.next = 4;
          break;
        case 3:
          _context3.prev = 3;
          _t3 = _context3["catch"](1);
          next(_t3);
        case 4:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[1, 3]]);
  }));
  return function update(_x7, _x8, _x9) {
    return _ref3.apply(this, arguments);
  };
}();
var moveCardToDifferentColumns = /*#__PURE__*/function () {
  var _ref4 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee4(req, res, next) {
    var result, _t4;
    return _regenerator["default"].wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _context4.next = 1;
          return _broadService.boardService.moveCardToDifferentColumns(req.body);
        case 1:
          result = _context4.sent;
          res.status(_httpStatusCodes.StatusCodes.OK).json(result);
          _context4.next = 3;
          break;
        case 2:
          _context4.prev = 2;
          _t4 = _context4["catch"](0);
          next(_t4);
        case 3:
        case "end":
          return _context4.stop();
      }
    }, _callee4, null, [[0, 2]]);
  }));
  return function moveCardToDifferentColumns(_x0, _x1, _x10) {
    return _ref4.apply(this, arguments);
  };
}();
var getBoards = /*#__PURE__*/function () {
  var _ref5 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee5(req, res, next) {
    var userId, _req$query, page, itemsPerPage, queryFilter, results, _t5;
    return _regenerator["default"].wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          userId = req.jwtDecoded._id; // page va itemsPerPage dược truyền vào trong query url từ phía FE nên BE sẽ lầy thông qua req.query
          _req$query = req.query, page = _req$query.page, itemsPerPage = _req$query.itemsPerPage;
          queryFilter = req.query.q || {
            title: req.query['q[title]'],
            description: req.query['q[description]']
          };
          _context5.next = 1;
          return _broadService.boardService.getBoards(userId, page, itemsPerPage, queryFilter);
        case 1:
          results = _context5.sent;
          res.status(_httpStatusCodes.StatusCodes.OK).json(results);
          _context5.next = 3;
          break;
        case 2:
          _context5.prev = 2;
          _t5 = _context5["catch"](0);
          next(_t5);
        case 3:
        case "end":
          return _context5.stop();
      }
    }, _callee5, null, [[0, 2]]);
  }));
  return function getBoards(_x11, _x12, _x13) {
    return _ref5.apply(this, arguments);
  };
}();
var boardController = exports.boardController = {
  createNew: createNew,
  getDetail: getDetail,
  update: update,
  moveCardToDifferentColumns: moveCardToDifferentColumns,
  getBoards: getBoards
};