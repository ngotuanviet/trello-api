"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
var _typeof = require("@babel/runtime/helpers/typeof");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.userModel = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _toConsumableArray2 = _interopRequireDefault(require("@babel/runtime/helpers/toConsumableArray"));
var _joi = _interopRequireWildcard(require("joi"));
var _mongodb = require("mongodb");
var _mongodb2 = require("../config/mongodb");
var _validators = require("../utils/validators");
var _Joi$string, _Joi$string2;
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, "default": e }; if (null === e || "object" != _typeof(e) && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t5 in e) "default" !== _t5 && {}.hasOwnProperty.call(e, _t5) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t5)) && (i.get || i.set) ? o(f, _t5, i) : f[_t5] = e[_t5]); return f; })(e, t); }
// Define tom 2 roles cho user, tuy việc mo rộng dự án nhự thể nào mà mọi người có thể thêm role tùy ý sao
//cho phù hợp sau.
var USER_ROLES = {
  CLIENT: 'client',
  ADMIN: 'admin'
};
var AUTH_PROVIDERS = {
  LOCAL: 'local',
  GOOGLE: 'google'
};

// Define Collection (name & schema)
var USER_COLLECTION_NAME = 'users';
var USER_COLLECTION_SCHEMA = _joi["default"].object({
  email: _joi["default"].string().required().pattern(_validators.EMAIL_RULE).message(_validators.EMAIL_RULE_MESSAGE),
  // unique
  password: _joi["default"].string().allow(null)["default"](null),
  authProvider: (_Joi$string = _joi["default"].string()).valid.apply(_Joi$string, (0, _toConsumableArray2["default"])(Object.values(AUTH_PROVIDERS)))["default"](AUTH_PROVIDERS.LOCAL),
  googleId: _joi["default"].string().allow(null)["default"](null),
  // username cat ra từ email sẽ có khả năng không unique bởi vì sẽ có những tên email trùng nhau nhưng từ
  // các nhà cung cắp khác nhau
  username: _joi["default"].string().required().trim().strict(),
  displayName: _joi["default"].string().required().trim().strict(),
  avatar: _joi["default"].string()["default"](null),
  role: (_Joi$string2 = _joi["default"].string()).valid.apply(_Joi$string2, (0, _toConsumableArray2["default"])(Object.values(USER_ROLES)))["default"](USER_ROLES.CLIENT),
  isActive: _joi["default"]["boolean"]()["default"](false),
  verifyToken: _joi["default"].string().allow(null)["default"](null),
  createAt: _joi["default"].date().timestamp('javascript')["default"](Date.now),
  updateAt: _joi["default"].date().timestamp('javascript')["default"](null),
  _destroy: _joi["default"]["boolean"]()["default"](false)
});
var INVALID_UPDATE_FIELDS = ['_id', 'email', 'username', 'createAt'];
var validateBeforeCreate = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(data) {
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.next = 1;
          return USER_COLLECTION_SCHEMA.validateAsync(data, {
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
    var validData, createdUser, _t;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 1;
          return validateBeforeCreate(data);
        case 1:
          validData = _context2.sent;
          _context2.next = 2;
          return (0, _mongodb2.GET_DB)().collection(USER_COLLECTION_NAME).insertOne(validData);
        case 2:
          createdUser = _context2.sent;
          return _context2.abrupt("return", createdUser);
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
  var _ref3 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee3(userId) {
    var result, _t2;
    return _regenerator["default"].wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 1;
          return (0, _mongodb2.GET_DB)().collection(USER_COLLECTION_NAME).findOne({
            _id: new _mongodb.ObjectId(userId)
          });
        case 1:
          result = _context3.sent;
          return _context3.abrupt("return", result);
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
var findOneByEmail = /*#__PURE__*/function () {
  var _ref4 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee4(email) {
    var result, _t3;
    return _regenerator["default"].wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _context4.next = 1;
          return (0, _mongodb2.GET_DB)().collection(USER_COLLECTION_NAME).findOne({
            email: email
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
  return function findOneByEmail(_x4) {
    return _ref4.apply(this, arguments);
  };
}();
var update = /*#__PURE__*/function () {
  var _ref5 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee5(userId, updateData) {
    var result, _t4;
    return _regenerator["default"].wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          Object.keys(updateData).forEach(function (fieldName) {
            if (INVALID_UPDATE_FIELDS.includes(fieldName)) {
              delete updateData[fieldName];
            }
          });
          _context5.next = 1;
          return (0, _mongodb2.GET_DB)().collection(USER_COLLECTION_NAME).findOneAndUpdate({
            _id: new _mongodb.ObjectId(userId)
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
var userModel = exports.userModel = {
  findOneByEmail: findOneByEmail,
  createNew: createNew,
  findOneById: findOneById,
  update: update,
  USER_ROLES: USER_ROLES,
  AUTH_PROVIDERS: AUTH_PROVIDERS,
  USER_COLLECTION_NAME: USER_COLLECTION_NAME,
  USER_COLLECTION_SCHEMA: USER_COLLECTION_SCHEMA
};