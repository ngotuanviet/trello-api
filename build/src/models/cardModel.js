"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.cardModel = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _joi = _interopRequireDefault(require("joi"));
var _validators = require("../utils/validators.js");
var _mongodb = require("../config/mongodb.js");
var _mongodb2 = require("mongodb");
var _constants = require("../utils/constants.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2["default"])(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
// Define Collection (name & schema)
var CARD_COLLECTION_NAME = 'cards';
var CARD_COLLECTION_SCHEMA = _joi["default"].object({
  boardId: _joi["default"].string().required().pattern(_validators.OBJECT_ID_RULE).message(_validators.OBJECT_ID_RULE_MESSAGE),
  columnId: _joi["default"].string().required().pattern(_validators.OBJECT_ID_RULE).message(_validators.OBJECT_ID_RULE_MESSAGE),
  title: _joi["default"].string().required().min(3).max(50).trim().strict(),
  description: _joi["default"].string().optional(),
  cover: _joi["default"].string()["default"](null),
  memberIds: _joi["default"].array().items(_joi["default"].string().pattern(_validators.OBJECT_ID_RULE).message(_validators.OBJECT_ID_RULE_MESSAGE))["default"]([]),
  // Dữ liệu comments của Card chúng ta sẽ học cách nhúng - embedded vào bản ghi Card luôn như dưới đây:
  comments: _joi["default"].array().items({
    userId: _joi["default"].string().pattern(_validators.OBJECT_ID_RULE).message(_validators.OBJECT_ID_RULE_MESSAGE),
    userEmail: _joi["default"].string().pattern(_validators.EMAIL_RULE).message(_validators.EMAIL_RULE_MESSAGE),
    userAvatar: _joi["default"].string(),
    userDisplayName: _joi["default"].string(),
    content: _joi["default"].string(),
    // Chỗ này lưu ý vì dùng hàm $push đe thêm comment nen khong set default Date.now luôn giong hàm
    //insertOne khi create được.
    commentedAt: _joi["default"].date().timestamp()
  })["default"]([]),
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
          return CARD_COLLECTION_SCHEMA.validateAsync(data, {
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
    var validData, NewData, createCard, _t;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 1;
          return validateBeforeCreate(data);
        case 1:
          validData = _context2.sent;
          NewData = _objectSpread(_objectSpread({}, validData), {}, {
            columnId: new _mongodb2.ObjectId(validData.columnId),
            boardId: new _mongodb2.ObjectId(validData.boardId)
          });
          _context2.next = 2;
          return (0, _mongodb.GET_DB)().collection(CARD_COLLECTION_NAME).insertOne(NewData);
        case 2:
          createCard = _context2.sent;
          return _context2.abrupt("return", createCard);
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
var findOneById = /*#__PURE__*/function () {
  var _ref3 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee3(id) {
    var _t2;
    return _regenerator["default"].wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 1;
          return (0, _mongodb.GET_DB)().collection(CARD_COLLECTION_NAME).findOne({
            _id: new _mongodb2.ObjectId(id)
          });
        case 1:
          return _context3.abrupt("return", _context3.sent);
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
  return function findOneById(_x3) {
    return _ref3.apply(this, arguments);
  };
}();
var INVALID_UPDATE_FIELDS = ['_id', 'createdAt', 'boardId'];
var update = /*#__PURE__*/function () {
  var _ref4 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee4(cardId, updateData) {
    var result, _t3;
    return _regenerator["default"].wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          // Lọc các field không cho phép trong INVALID_UPDATE_FIELDS
          Object.keys(updateData).forEach(function (fieldName) {
            if (INVALID_UPDATE_FIELDS.includes(fieldName)) {
              delete updateData[fieldName];
            }
          });
          if (updateData.columnId) {
            updateData.columnId = new _mongodb2.ObjectId(updateData.columnId);
          }
          _context4.next = 1;
          return (0, _mongodb.GET_DB)().collection(CARD_COLLECTION_NAME).findOneAndUpdate({
            _id: new _mongodb2.ObjectId(cardId)
          }, {
            $set: updateData
          }, {
            returnDocument: 'after'
          });
        case 1:
          result = _context4.sent;
          return _context4.abrupt("return", result);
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
  return function update(_x4, _x5) {
    return _ref4.apply(this, arguments);
  };
}();
var deleteManyByColumnId = /*#__PURE__*/function () {
  var _ref5 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee5(columnId) {
    var result, _t4;
    return _regenerator["default"].wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          _context5.next = 1;
          return (0, _mongodb.GET_DB)().collection(CARD_COLLECTION_NAME).deleteMany({
            columnId: new _mongodb2.ObjectId(columnId)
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
  return function deleteManyByColumnId(_x6) {
    return _ref5.apply(this, arguments);
  };
}();
/**
* Đầy mot phần tử comment vào đầu mang comments!
* - Trong JS, ngược lại với push (thêm phần tử vào cuối mảng) sẽ là unshift (thêm phần tử vào đầu mằng)
* - Nhưng trong mongodb hiện tại chỉ có $push - mặc định đầy phần tử vào cuối mảng.
* Dĩ nhiên cứ lưu comment mới vào cuối mằng cũng được, nhưng nay sẽ học cách để thêm phần tử vào đầu mang
trong mongodb.
* Vần dùng $push, nhưng bọc data vào Array đe trong $each và chỉ định $position: 0
*/
var unshiftNewComment = /*#__PURE__*/function () {
  var _ref6 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee6(cardId, commentData) {
    var result, _t5;
    return _regenerator["default"].wrap(function (_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          _context6.prev = 0;
          _context6.next = 1;
          return (0, _mongodb.GET_DB)().collection(CARD_COLLECTION_NAME).findOneAndUpdate({
            _id: new _mongodb2.ObjectId(cardId)
          }, {
            $push: {
              comments: {
                $each: [commentData],
                $position: 0
              }
            }
          }, {
            returnDocument: 'after'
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
  return function unshiftNewComment(_x7, _x8) {
    return _ref6.apply(this, arguments);
  };
}();
var updateMembers = /*#__PURE__*/function () {
  var _ref7 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee7(cardId, incomingMemberInfo) {
    var updateCondition, result, _t6;
    return _regenerator["default"].wrap(function (_context7) {
      while (1) switch (_context7.prev = _context7.next) {
        case 0:
          _context7.prev = 0;
          // Tạo ra một biến updateCondition ban đầu là rồng
          updateCondition = {};
          if (incomingMemberInfo.action == _constants.CARD_MEMBER_ACTIONS.ADD) {
            // console. log('Trường hợp Add, dùng $push: ', incomingMemberInfo)
            updateCondition = {
              $push: {
                memberIds: new _mongodb2.ObjectId(incomingMemberInfo.userId)
              }
            };
          }
          if (incomingMemberInfo.action === _constants.CARD_MEMBER_ACTIONS.REMOVE) {
            // console. log('Trường hp Remove, dung $pull: ', incomingMemberInfo)
            updateCondition = {
              $pull: {
                memberIds: new _mongodb2.ObjectId(incomingMemberInfo.userId)
              }
            };
          }
          _context7.next = 1;
          return (0, _mongodb.GET_DB)().collection(CARD_COLLECTION_NAME).findOneAndUpdate({
            _id: new _mongodb2.ObjectId(cardId)
          }, updateCondition,
          // truyền cái updateCondition ở đây
          {
            returnDocument: 'after'
          });
        case 1:
          result = _context7.sent;
          return _context7.abrupt("return", result);
        case 2:
          _context7.prev = 2;
          _t6 = _context7["catch"](0);
          throw new Error(_t6);
        case 3:
        case "end":
          return _context7.stop();
      }
    }, _callee7, null, [[0, 2]]);
  }));
  return function updateMembers(_x9, _x0) {
    return _ref7.apply(this, arguments);
  };
}();
var cardModel = exports.cardModel = {
  CARD_COLLECTION_NAME: CARD_COLLECTION_NAME,
  CARD_COLLECTION_SCHEMA: CARD_COLLECTION_SCHEMA,
  createNew: createNew,
  findOneById: findOneById,
  update: update,
  deleteManyByColumnId: deleteManyByColumnId,
  unshiftNewComment: unshiftNewComment,
  updateMembers: updateMembers
};