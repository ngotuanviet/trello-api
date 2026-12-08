"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.columnModel = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _joi = _interopRequireDefault(require("joi"));
var _validators = require("../utils/validators.js");
var _mongodb = require("../config/mongodb.js");
var _mongodb2 = require("mongodb");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2["default"])(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
// Define Collection (name & schema)
var COLUMN_COLLECTION_NAME = 'columns';
var COLUMN_COLLECTION_SCHEMA = _joi["default"].object({
  boardId: _joi["default"].string().required().pattern(_validators.OBJECT_ID_RULE).message(_validators.OBJECT_ID_RULE_MESSAGE),
  title: _joi["default"].string().required().min(3).max(50).trim().strict(),
  // Lưu ý các item trong mảng cardOrderIds là ObjectId nên cần thêm pattern cho chuẩn nhé, (lúc quay video số 57 mình quên nhưng sang đầu video số 58 sẽ có nhắc lại về cái này.)
  cardOrderIds: _joi["default"].array().items(_joi["default"].string().pattern(_validators.OBJECT_ID_RULE).message(_validators.OBJECT_ID_RULE_MESSAGE))["default"]([]),
  createdAt: _joi["default"].date().timestamp('javascript')["default"](Date.now),
  updatedAt: _joi["default"].date().timestamp('javascript')["default"](null),
  _destroy: _joi["default"]["boolean"]()["default"](false)
});
var validateBeforeCreate = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(data) {
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.next = 1;
          return COLUMN_COLLECTION_SCHEMA.validateAsync(data, {
            abortEarly: false
          });
        case 1:
          return _context.abrupt("return", _context.sent);
        case 2:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return function validateBeforeCreate(_x) {
    return _ref.apply(this, arguments);
  };
}();
var createNew = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(data) {
    var validData, newDataColumn, createColumn, _t;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 1;
          return validateBeforeCreate(data);
        case 1:
          validData = _context2.sent;
          newDataColumn = _objectSpread({
            boardId: new _mongodb2.ObjectId(validData.boardId)
          }, validData);
          _context2.next = 2;
          return (0, _mongodb.GET_DB)().collection(COLUMN_COLLECTION_NAME).insertOne(newDataColumn);
        case 2:
          createColumn = _context2.sent;
          return _context2.abrupt("return", createColumn);
        case 3:
          _context2.prev = 3;
          _t = _context2["catch"](0);
          throw new Error(_t);
        case 4:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[0, 3]]);
  }));
  return function createNew(_x2) {
    return _ref2.apply(this, arguments);
  };
}();
// Nhiệm vụ hàm này push 1 giá trị cardId và cuối mảng cardOrderIds

var pushCardOrderIds = /*#__PURE__*/function () {
  var _ref3 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee3(card) {
    var result, _t2;
    return _regenerator["default"].wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 1;
          return (0, _mongodb.GET_DB)().collection(COLUMN_COLLECTION_NAME).findOneAndUpdate({
            _id: new _mongodb2.ObjectId(card.columnId)
          }, {
            $push: {
              cardOrderIds: new _mongodb2.ObjectId(card._id)
            }
          }, {
            returnDocument: 'after'
          });
        case 1:
          result = _context3.sent;
          return _context3.abrupt("return", result || null);
        case 2:
          _context3.prev = 2;
          _t2 = _context3["catch"](0);
          throw new Error(_t2);
        case 3:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[0, 2]]);
  }));
  return function pushCardOrderIds(_x3) {
    return _ref3.apply(this, arguments);
  };
}();
var findOneById = /*#__PURE__*/function () {
  var _ref4 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee4(id) {
    var _t3;
    return _regenerator["default"].wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _context4.next = 1;
          return (0, _mongodb.GET_DB)().collection(COLUMN_COLLECTION_NAME).findOne({
            _id: new _mongodb2.ObjectId(id)
          });
        case 1:
          return _context4.abrupt("return", _context4.sent);
        case 2:
          _context4.prev = 2;
          _t3 = _context4["catch"](0);
          throw new Error(_t3);
        case 3:
        case "end":
          return _context4.stop();
      }
    }, _callee4, null, [[0, 2]]);
  }));
  return function findOneById(_x4) {
    return _ref4.apply(this, arguments);
  };
}();
var INVALID_UPDATE_FIELDS = ['_id', 'createdAt', 'boardId'];
var update = /*#__PURE__*/function () {
  var _ref5 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee5(columnId, updateData) {
    var result, _t4;
    return _regenerator["default"].wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          // Lọc các field không cho phép trong INVALID_UPDATE_FIELDS
          Object.keys(updateData).forEach(function (fieldName) {
            if (INVALID_UPDATE_FIELDS.includes(fieldName)) {
              delete updateData[fieldName];
              throw new Error("Kh\xF4ng \u0111\u01B0\u1EE3c c\u1EADp nh\u1EADt tr\u01B0\u1EDDng : ".concat(JSON.stringify(updateData[fieldName])));
            }
          });
          if (updateData.cardOrderIds) {
            updateData.cardOrderIds = updateData.cardOrderIds.map(function (_id) {
              return new _mongodb2.ObjectId(_id);
            });
          }
          _context5.next = 1;
          return (0, _mongodb.GET_DB)().collection(COLUMN_COLLECTION_NAME).findOneAndUpdate({
            _id: new _mongodb2.ObjectId(columnId)
          }, {
            $set: updateData
          }, {
            returnDocument: 'after'
          });
        case 1:
          result = _context5.sent;
          return _context5.abrupt("return", result);
        case 2:
          _context5.prev = 2;
          _t4 = _context5["catch"](0);
          throw new Error(_t4);
        case 3:
        case "end":
          return _context5.stop();
      }
    }, _callee5, null, [[0, 2]]);
  }));
  return function update(_x5, _x6) {
    return _ref5.apply(this, arguments);
  };
}();
var deleteOneById = /*#__PURE__*/function () {
  var _ref6 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee6(columnId) {
    var result, _t5;
    return _regenerator["default"].wrap(function (_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          _context6.prev = 0;
          _context6.next = 1;
          return (0, _mongodb.GET_DB)().collection(COLUMN_COLLECTION_NAME).deleteOne({
            _id: new _mongodb2.ObjectId(columnId)
          });
        case 1:
          result = _context6.sent;
          return _context6.abrupt("return", result);
        case 2:
          _context6.prev = 2;
          _t5 = _context6["catch"](0);
          throw new Error(_t5);
        case 3:
        case "end":
          return _context6.stop();
      }
    }, _callee6, null, [[0, 2]]);
  }));
  return function deleteOneById(_x7) {
    return _ref6.apply(this, arguments);
  };
}();
var columnModel = exports.columnModel = {
  COLUMN_COLLECTION_NAME: COLUMN_COLLECTION_NAME,
  COLUMN_COLLECTION_SCHEMA: COLUMN_COLLECTION_SCHEMA,
  createNew: createNew,
  findOneById: findOneById,
  pushCardOrderIds: pushCardOrderIds,
  update: update,
  deleteOneById: deleteOneById
};