"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.boardService = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _formatters = require("../utils/formatters.js");
var _boardModel = require("../models/boardModel.js");
var _columnModel = require("../models/columnModel.js");
var _cardModel = require("../models/cardModel.js");
var _ApiError = _interopRequireDefault(require("../utils/ApiError.js"));
var _httpStatusCodes = require("http-status-codes");
var _lodash = _interopRequireDefault(require("lodash"));
var _constants = require("../utils/constants.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2["default"])(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; } /* eslint-disable no-useless-catch */
var createNew = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(userId, reqBody) {
    var newBoard, createBoard, getNewBoard, _t;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          newBoard = _objectSpread(_objectSpread({}, reqBody), {}, {
            slug: (0, _formatters.slugify)(reqBody.title)
          });
          _context.next = 1;
          return _boardModel.boardModel.createNew(userId, newBoard);
        case 1:
          createBoard = _context.sent;
          _context.next = 2;
          return _boardModel.boardModel.findOneById(createBoard.insertedId.toString());
        case 2:
          getNewBoard = _context.sent;
          return _context.abrupt("return", getNewBoard);
        case 3:
          _context.prev = 3;
          _t = _context["catch"](0);
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.BAD_REQUEST, 'Lỗi tạo board mới');
        case 4:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[0, 3]]);
  }));
  return function createNew(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();
var getDetail = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(userId, id) {
    var board, _t2;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 1;
          return _boardModel.boardModel.getDetails(userId, id);
        case 1:
          board = _context2.sent;
          if (board) {
            _context2.next = 2;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_FOUND, 'board không tồn tại');
        case 2:
          // cloneDeep để sao chép mảng không ảnh hưởng đến mảng ban đầu
          // const resBoard = cloneDeep(board)
          // đưa card về đúng columns
          // console.log(resBoard.columns);

          board.columns.forEach(function (column) {
            column.cards = board.cards.filter(function (card) {
              return card.columnId.toString() === column._id.toString();
            });
          });
          delete board.cards;
          return _context2.abrupt("return", board);
        case 3:
          _context2.prev = 3;
          _t2 = _context2["catch"](0);
          throw _t2;
        case 4:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[0, 3]]);
  }));
  return function getDetail(_x3, _x4) {
    return _ref2.apply(this, arguments);
  };
}();
var update = /*#__PURE__*/function () {
  var _ref3 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee3(boardId, data) {
    var updateData, updatedBoard, _t3;
    return _regenerator["default"].wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          updateData = _objectSpread(_objectSpread({}, data), {}, {
            updatedAt: Date.now()
          });
          _context3.next = 1;
          return _boardModel.boardModel.update(boardId, updateData);
        case 1:
          updatedBoard = _context3.sent;
          return _context3.abrupt("return", updatedBoard);
        case 2:
          _context3.prev = 2;
          _t3 = _context3["catch"](0);
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.BAD_REQUEST, 'Lỗi cập nhật board');
        case 3:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[0, 2]]);
  }));
  return function update(_x5, _x6) {
    return _ref3.apply(this, arguments);
  };
}();
var moveCardToDifferentColumns = /*#__PURE__*/function () {
  var _ref4 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee4(reqBody) {
    var _t4;
    return _regenerator["default"].wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _context4.next = 1;
          return _columnModel.columnModel.update(reqBody.prevColumnId, {
            cardOrderIds: reqBody.prevCardOrderIds
          });
        case 1:
          _context4.next = 2;
          return _columnModel.columnModel.update(reqBody.nextColumnId, {
            cardOrderIds: reqBody.nextCardOrderIds,
            updatedAt: Date.now()
          });
        case 2:
          _context4.next = 3;
          return _cardModel.cardModel.update(reqBody.currentCardId, {
            columnId: reqBody.nextColumnId,
            updatedAt: Date.now()
          });
        case 3:
          return _context4.abrupt("return", {
            updateResult: 'Successfully'
          });
        case 4:
          _context4.prev = 4;
          _t4 = _context4["catch"](0);
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.BAD_REQUEST, 'Lỗi di chuyển card');
        case 5:
        case "end":
          return _context4.stop();
      }
    }, _callee4, null, [[0, 4]]);
  }));
  return function moveCardToDifferentColumns(_x7) {
    return _ref4.apply(this, arguments);
  };
}();
var getBoards = /*#__PURE__*/function () {
  var _ref5 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee5(userId, page, itemsPerPage, queryFilter) {
    var result, _t5;
    return _regenerator["default"].wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          if (!page) page = _constants.DEFAULT_PAGE;
          if (!itemsPerPage) itemsPerPage = _constants.DEFAULT_ITEMS_PER_PAGE;
          _context5.next = 1;
          return _boardModel.boardModel.getBoards(userId, parseInt(page, 10), parseInt(itemsPerPage, 10), queryFilter);
        case 1:
          result = _context5.sent;
          return _context5.abrupt("return", result);
        case 2:
          _context5.prev = 2;
          _t5 = _context5["catch"](0);
          throw _t5;
        case 3:
        case "end":
          return _context5.stop();
      }
    }, _callee5, null, [[0, 2]]);
  }));
  return function getBoards(_x8, _x9, _x0, _x1) {
    return _ref5.apply(this, arguments);
  };
}();
var boardService = exports.boardService = {
  createNew: createNew,
  getDetail: getDetail,
  update: update,
  moveCardToDifferentColumns: moveCardToDifferentColumns,
  getBoards: getBoards
};