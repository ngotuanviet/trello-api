"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.columnService = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _httpStatusCodes = require("http-status-codes");
var _ApiError = _interopRequireDefault(require("../utils/ApiError.js"));
var _columnModel = require("../models/columnModel.js");
var _boardModel = require("../models/boardModel.js");
var _cardModel = require("../models/cardModel.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2["default"])(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
var createNew = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(reqBody) {
    var createColumn, getNewColumn, _t;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 1;
          return _columnModel.columnModel.createNew(reqBody);
        case 1:
          createColumn = _context.sent;
          _context.next = 2;
          return _columnModel.columnModel.findOneById(createColumn.insertedId.toString());
        case 2:
          getNewColumn = _context.sent;
          if (!getNewColumn) {
            _context.next = 3;
            break;
          }
          // sử lý cấu trúc data ở dây trước khi trả dữ liệu về
          getNewColumn.cards = [];
          // Cập nhật mảng columnsOrderIds trong collection boards\
          _context.next = 3;
          return _boardModel.boardModel.pushColumnOrderIds(getNewColumn);
        case 3:
          return _context.abrupt("return", getNewColumn);
        case 4:
          _context.prev = 4;
          _t = _context["catch"](0);
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.BAD_REQUEST, 'Lỗi tạo column');
        case 5:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[0, 4]]);
  }));
  return function createNew(_x) {
    return _ref.apply(this, arguments);
  };
}();
var update = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(columnId, data) {
    var updateData, updatedColumn, _t2;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          updateData = _objectSpread(_objectSpread({}, data), {}, {
            updatedAt: Date.now()
          });
          _context2.next = 1;
          return _columnModel.columnModel.update(columnId, updateData);
        case 1:
          updatedColumn = _context2.sent;
          return _context2.abrupt("return", updatedColumn);
        case 2:
          _context2.prev = 2;
          _t2 = _context2["catch"](0);
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.BAD_REQUEST, 'Lỗi tìm board mới');
        case 3:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[0, 2]]);
  }));
  return function update(_x2, _x3) {
    return _ref2.apply(this, arguments);
  };
}();
var deleteColumn = /*#__PURE__*/function () {
  var _ref3 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee3(columnId) {
    var targetColumn, _t3;
    return _regenerator["default"].wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 1;
          return _columnModel.columnModel.findOneById(columnId);
        case 1:
          targetColumn = _context3.sent;
          if (targetColumn) {
            _context3.next = 2;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_FOUND, 'Column not found!');
        case 2:
          _context3.next = 3;
          return _columnModel.columnModel.deleteOneById(columnId);
        case 3:
          _context3.next = 4;
          return _cardModel.cardModel.deleteManyByColumnId(columnId);
        case 4:
          _context3.next = 5;
          return _boardModel.boardModel.pullColumnOrderIds(targetColumn);
        case 5:
          return _context3.abrupt("return", {
            StatusCode: 200,
            deleteResult: 'Column and its Cards deleted successfully!'
          });
        case 6:
          _context3.prev = 6;
          _t3 = _context3["catch"](0);
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.BAD_REQUEST, 'Error Delete Column');
        case 7:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[0, 6]]);
  }));
  return function deleteColumn(_x4) {
    return _ref3.apply(this, arguments);
  };
}();
var columnService = exports.columnService = {
  createNew: createNew,
  update: update,
  deleteColumn: deleteColumn
};