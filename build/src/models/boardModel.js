"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.boardModel = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _joi = _interopRequireDefault(require("joi"));
var _mongodb = require("mongodb");
var _validators = require("../utils/validators.js");
var _mongodb2 = require("../config/mongodb.js");
var _constants = require("../utils/constants.js");
var _columnModel = require("../models/columnModel.js");
var _cardModel = require("../models/cardModel.js");
var _algorithms = require("../utils/algorithms.js");
var _userModel = require("./userModel.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2["default"])(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
// define collection
var BOARD_COLLECTION_NAME = 'boards';
var BOARD_COLLECTION_SCHEMA = _joi["default"].object({
  title: _joi["default"].string().required().min(3).max(50).trim().strict(),
  slug: _joi["default"].string().required().min(3).trim().strict(),
  description: _joi["default"].string().required().min(3).max(255).trim().strict(),
  type: _joi["default"].string().valid(_constants.BOARD_TYPES.PUBLIC, _constants.BOARD_TYPES.PRIVATE).required(),
  columnOrderIds: _joi["default"].array().items(_joi["default"].string().pattern(_validators.OBJECT_ID_RULE).message(_validators.OBJECT_ID_RULE_MESSAGE))["default"]([]),
  //những admin của  board
  ownerIds: _joi["default"].array().items(_joi["default"].string().pattern(_validators.OBJECT_ID_RULE).message(_validators.OBJECT_ID_RULE_MESSAGE))["default"]([]),
  // những thành viên của board
  memberIds: _joi["default"].array().items(_joi["default"].string().pattern(_validators.OBJECT_ID_RULE).message(_validators.OBJECT_ID_RULE_MESSAGE))["default"]([]),
  createAt: _joi["default"].date().timestamp('javascript')["default"](Date.now()),
  updateAt: _joi["default"].date().timestamp('javascript')["default"](null),
  _destroy: _joi["default"]["boolean"]()["default"](false)
});
// chỉ định các trường không muốn cập nhật trong hàm update
var INVALID_UPDATE_FIELDS = ['_id', 'createdAt'];
var validateBeforeCreate = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(data) {
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.next = 1;
          return BOARD_COLLECTION_SCHEMA.validateAsync(data, {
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
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(userId, data) {
    var validData, newBoardToAdd, createBoard, _t;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 1;
          return validateBeforeCreate(data);
        case 1:
          validData = _context2.sent;
          newBoardToAdd = _objectSpread(_objectSpread({}, validData), {}, {
            ownerIds: [new _mongodb.ObjectId(userId)]
          });
          _context2.next = 2;
          return (0, _mongodb2.GET_DB)().collection(BOARD_COLLECTION_NAME).insertOne(newBoardToAdd);
        case 2:
          createBoard = _context2.sent;
          return _context2.abrupt("return", createBoard);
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
  return function createNew(_x2, _x3) {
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
          return (0, _mongodb2.GET_DB)().collection(BOARD_COLLECTION_NAME).findOne({
            _id: new _mongodb.ObjectId(id)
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
  return function findOneById(_x4) {
    return _ref3.apply(this, arguments);
  };
}();
var getDetails = /*#__PURE__*/function () {
  var _ref4 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee4(userId, boardId) {
    var queryConditions, result, _t3;
    return _regenerator["default"].wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          queryConditions = [{
            _id: new _mongodb.ObjectId(boardId)
          }, {
            _destroy: false
          }, {
            $or: [{
              ownerIds: {
                $all: [new _mongodb.ObjectId(userId)]
              }
            }, {
              memberIds: {
                $all: [new _mongodb.ObjectId(userId)]
              }
            }]
          }]; // return await GET_DB().collection(BOARD_COLLECTION_NAME).findOne({ _id: new ObjectId(id) })
          _context4.next = 1;
          return (0, _mongodb2.GET_DB)().collection(BOARD_COLLECTION_NAME).aggregate([{
            $match: {
              $and: queryConditions
            }
          }, {
            $lookup: {
              from: _columnModel.columnModel.COLUMN_COLLECTION_NAME,
              "let": {
                board_id: '$_id'
              },
              pipeline: [{
                $match: {
                  $expr: {
                    $or: [{
                      $eq: ['$boardId', '$$board_id']
                    }, {
                      $eq: ['$boardId', {
                        $toString: '$$board_id'
                      }]
                    }]
                  }
                }
              }],
              as: 'columns'
            }
          }, {
            $lookup: {
              from: _cardModel.cardModel.CARD_COLLECTION_NAME,
              "let": {
                board_id: '$_id'
              },
              pipeline: [{
                $match: {
                  $expr: {
                    $or: [{
                      $eq: ['$boardId', '$$board_id']
                    }, {
                      $eq: ['$boardId', {
                        $toString: '$$board_id'
                      }]
                    }]
                  }
                }
              }],
              as: 'cards'
            }
          }, {
            $lookup: {
              from: _userModel.userModel.USER_COLLECTION_NAME,
              localField: 'ownerIds',
              foreignField: '_id',
              as: 'owners',
              // pipeline trong lookup là để xử lý một hoặc nhiều luồng cần thiết
              // $project để chỉ định vài field không muốn lấy về bằng cách gán nó giá trị 0
              pipeline: [{
                $project: {
                  'password': 0,
                  'verifyToken': 0
                }
              }]
            }
          }, {
            $lookup: {
              from: _userModel.userModel.USER_COLLECTION_NAME,
              localField: 'memberIds',
              foreignField: '_id',
              as: 'members',
              pipeline: [{
                $project: {
                  'password': 0,
                  'verifyToken': 0
                }
              }]
            }
          }]).toArray();
        case 1:
          result = _context4.sent;
          return _context4.abrupt("return", result[0] || null);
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
  return function getDetails(_x5, _x6) {
    return _ref4.apply(this, arguments);
  };
}();
// Nhiệm vụ hàm này push 1 giá trị columnId và cuối mảng columnOrderIds
var pushColumnOrderIds = /*#__PURE__*/function () {
  var _ref5 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee5(column) {
    var result, _t4;
    return _regenerator["default"].wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          _context5.next = 1;
          return (0, _mongodb2.GET_DB)().collection(BOARD_COLLECTION_NAME).findOneAndUpdate({
            _id: new _mongodb.ObjectId(column.boardId)
          }, {
            $push: {
              columnOrderIds: new _mongodb.ObjectId(column._id)
            }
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
  return function pushColumnOrderIds(_x7) {
    return _ref5.apply(this, arguments);
  };
}();
var update = /*#__PURE__*/function () {
  var _ref6 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee6(boardId, updateData) {
    var result, _t5;
    return _regenerator["default"].wrap(function (_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          _context6.prev = 0;
          // Lọc các field không cho phép trong INVALID_UPDATE_FIELDS
          Object.keys(updateData).forEach(function (fieldName) {
            if (INVALID_UPDATE_FIELDS.includes(fieldName)) {
              delete updateData[fieldName];
              throw new Error("Kh\xF4ng \u0111\u01B0\u1EE3c c\u1EADp nh\u1EADt tr\u01B0\u1EDDng : ".concat(JSON.stringify(updateData[fieldName])));
            }
          });
          if (updateData.columnOrderIds) {
            updateData.columnOrderIds = updateData.columnOrderIds.map(function (_id) {
              return new _mongodb.ObjectId(_id);
            });
          }
          _context6.next = 1;
          return (0, _mongodb2.GET_DB)().collection(BOARD_COLLECTION_NAME).findOneAndUpdate({
            _id: new _mongodb.ObjectId(boardId)
          }, {
            $set: updateData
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
  return function update(_x8, _x9) {
    return _ref6.apply(this, arguments);
  };
}();
// Lấy một phần tử columnId ra khỏi mảng columnOrderIds
// sử dụng pull trong mongoDB ở trường hợp này để lấy một phần tử ra khỏi mảng rồi xoá nó đi
var pullColumnOrderIds = /*#__PURE__*/function () {
  var _ref7 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee7(column) {
    var result, _t6;
    return _regenerator["default"].wrap(function (_context7) {
      while (1) switch (_context7.prev = _context7.next) {
        case 0:
          _context7.prev = 0;
          _context7.next = 1;
          return (0, _mongodb2.GET_DB)().collection(BOARD_COLLECTION_NAME).findOneAndUpdate({
            _id: new _mongodb.ObjectId(column.boardId)
          }, {
            $pull: {
              columnOrderIds: new _mongodb.ObjectId(column._id)
            }
          }, {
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
  return function pullColumnOrderIds(_x0) {
    return _ref7.apply(this, arguments);
  };
}();
var getBoards = /*#__PURE__*/function () {
  var _ref8 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee8(userId, page, itemsPerPage, queryFilter) {
    var _res$queryTotalBoards, queryConditions, query, res, _t7;
    return _regenerator["default"].wrap(function (_context8) {
      while (1) switch (_context8.prev = _context8.next) {
        case 0:
          _context8.prev = 0;
          queryConditions = [
          // Đièu kiện 1: Board chưa bị xoá
          {
            _destroy: false
          },
          // Điều kiện 02: cái thằng userId đang thực hiện request nay no phai thuộc vào một trong 2 cái mang ownerIds hoac memberIds, su dung toan tu Sall cua mongodb

          {
            $or: [{
              ownerIds: {
                $all: [new _mongodb.ObjectId(userId)]
              }
            }, {
              memberIds: {
                $all: [new _mongodb.ObjectId(userId)]
              }
            }]
          }]; // Xử lý query filter cho từng trường hợp search board VD set theo title
          if (queryFilter) {
            Object.keys(queryFilter).forEach(function (key) {
              // queryFilters[key] ví dụ queryFilters[title] nều phía FE đầy lên q[title]
              // Có phân biệt chữ hoa chữ thường
              // queryConditions.push({
              //   [key]: { $regex: queryFilter[key] }
              // })
              // không phân biệt chữ hoa chữ thường
              queryConditions.push((0, _defineProperty2["default"])({}, key, {
                $regex: new RegExp(queryFilter[key], 'i')
              }));
            });
          }
          _context8.next = 1;
          return (0, _mongodb2.GET_DB)().collection(BOARD_COLLECTION_NAME).aggregate([{
            $match: {
              $and: queryConditions
            }
          },
          // sort title cua board theo A-Z (mac dinh se bị chữ B hoa đứng trước chữ a thường (theo chuan bang ma ASCII)
          {
            $sort: {
              title: 1
            }
          },
          // $facet xử lý nhiều luồng trong một query
          {
            $facet: {
              // Luồng thứ nhất: Query boards \
              'queryBoards': [{
                $skip: (0, _algorithms.pagingSkipValue)(page, itemsPerPage)
              },
              // bả qua số lương bản ghi của những page trước đó
              {
                $limit: itemsPerPage
              } // Giới hạn tối đa số lượng bản ghi trả về trên 1 trang
              ],
              // Luồng thứ hai: Query đến tổng số lượng bản ghi board trong database và trả về biến countedAllBoards
              'queryTotalBoards': [{
                $count: 'countedAllBoards'
              }]
            }
          }],
          // Khai báo thêm thuộc tính collation locale 'en' để fix chứ B hoa và chữ a thường ở trên
          // https://www.mongodb.com/docs/v6.0/reference/collation/#std-label-collation-document-fields
          {
            collation: {
              locale: 'en'
            }
          }).toArray();
        case 1:
          query = _context8.sent;
          // console.log("🚀 ~ getBoards ~ query:", query)
          res = query[0];
          return _context8.abrupt("return", {
            boards: res.queryBoards || [],
            totalBoards: ((_res$queryTotalBoards = res.queryTotalBoards[0]) === null || _res$queryTotalBoards === void 0 ? void 0 : _res$queryTotalBoards.countedAllBoards) || 0
          });
        case 2:
          _context8.prev = 2;
          _t7 = _context8["catch"](0);
          throw new Error(_t7);
        case 3:
        case "end":
          return _context8.stop();
      }
    }, _callee8, null, [[0, 2]]);
  }));
  return function getBoards(_x1, _x10, _x11, _x12) {
    return _ref8.apply(this, arguments);
  };
}();
var pushMemberIds = /*#__PURE__*/function () {
  var _ref9 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee9(boardId, userId) {
    var result, _t8;
    return _regenerator["default"].wrap(function (_context9) {
      while (1) switch (_context9.prev = _context9.next) {
        case 0:
          _context9.prev = 0;
          _context9.next = 1;
          return (0, _mongodb2.GET_DB)().collection(BOARD_COLLECTION_NAME).findOneAndUpdate({
            _id: new _mongodb.ObjectId(boardId)
          }, {
            $push: {
              memberIds: new _mongodb.ObjectId(userId)
            }
          }, {
            returnDocument: 'after'
          });
        case 1:
          result = _context9.sent;
          return _context9.abrupt("return", result);
        case 2:
          _context9.prev = 2;
          _t8 = _context9["catch"](0);
          throw new Error(_t8);
        case 3:
        case "end":
          return _context9.stop();
      }
    }, _callee9, null, [[0, 2]]);
  }));
  return function pushMemberIds(_x13, _x14) {
    return _ref9.apply(this, arguments);
  };
}();
var boardModel = exports.boardModel = {
  BOARD_COLLECTION_NAME: BOARD_COLLECTION_NAME,
  BOARD_COLLECTION_SCHEMA: BOARD_COLLECTION_SCHEMA,
  createNew: createNew,
  findOneById: findOneById,
  getDetails: getDetails,
  pushColumnOrderIds: pushColumnOrderIds,
  update: update,
  pullColumnOrderIds: pullColumnOrderIds,
  getBoards: getBoards,
  pushMemberIds: pushMemberIds
};
// boardId: 6a4b65841f2db783506bbb9d
// columnId: 6a4b6c04dcac4aebdb6c12d5
// cardId: 6a4b6cbadcac4aebdb6c12d7