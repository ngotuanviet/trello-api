"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.userController = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _httpStatusCodes = require("http-status-codes");
var _ms = _interopRequireDefault(require("ms"));
var _userService = require("../services/userService");
var _ApiError = _interopRequireDefault(require("../utils/ApiError"));
var createNew = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(req, res, next) {
    var createUser, _t;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 1;
          return _userService.userService.createNew(req.body);
        case 1:
          createUser = _context.sent;
          res.status(_httpStatusCodes.StatusCodes.CREATED).json(createUser);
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
var verifyAccount = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(req, res, next) {
    var result, _t2;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 1;
          return _userService.userService.verifyAccount(req.body);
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
  return function verifyAccount(_x4, _x5, _x6) {
    return _ref2.apply(this, arguments);
  };
}();
var login = /*#__PURE__*/function () {
  var _ref3 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee3(req, res, next) {
    var result, _t3;
    return _regenerator["default"].wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 1;
          return _userService.userService.login(req.body);
        case 1:
          result = _context3.sent;
          /**
           * * xử lý trả về http only cookie cho phía trình duyệt
          * Về cái maxAge và thư viện ms: https://expressjs.com/en/api.html
          * Đổi với cái maxAge - thời gian sống của Cookie thi chúng ta sẽ để tổi đa 14 ngày, tùy dự án.Lưu ý
           */

          res.cookie('accessToken', result.accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            maxAge: (0, _ms["default"])('14 days')
          });
          res.cookie('refreshToken', result.refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            maxAge: (0, _ms["default"])('14 days')
          });
          res.status(_httpStatusCodes.StatusCodes.OK).json(result);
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
  return function login(_x7, _x8, _x9) {
    return _ref3.apply(this, arguments);
  };
}();
var logout = /*#__PURE__*/function () {
  var _ref4 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee4(req, res, next) {
    return _regenerator["default"].wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          try {
            // xoá cookie
            res.clearCookie('accessToken', {
              httpOnly: true,
              secure: true,
              sameSite: 'none'
            });
            res.clearCookie('refreshToken', {
              httpOnly: true,
              secure: true,
              sameSite: 'none'
            });
            res.status(_httpStatusCodes.StatusCodes.OK).json({
              loggedOut: true
            });
          } catch (error) {
            next(error);
          }
        case 1:
        case "end":
          return _context4.stop();
      }
    }, _callee4);
  }));
  return function logout(_x0, _x1, _x10) {
    return _ref4.apply(this, arguments);
  };
}();
var googleLogin = /*#__PURE__*/function () {
  var _ref5 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee5(req, res, next) {
    var result, _t4;
    return _regenerator["default"].wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          _context5.next = 1;
          return _userService.userService.googleLogin(req.body.credential);
        case 1:
          result = _context5.sent;
          res.cookie('accessToken', result.accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            maxAge: (0, _ms["default"])('14 days')
          });
          res.cookie('refreshToken', result.refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            maxAge: (0, _ms["default"])('14 days')
          });
          res.status(_httpStatusCodes.StatusCodes.OK).json(result);
          _context5.next = 3;
          break;
        case 2:
          _context5.prev = 2;
          _t4 = _context5["catch"](0);
          next(_t4);
        case 3:
        case "end":
          return _context5.stop();
      }
    }, _callee5, null, [[0, 2]]);
  }));
  return function googleLogin(_x11, _x12, _x13) {
    return _ref5.apply(this, arguments);
  };
}();
var refreshToken = /*#__PURE__*/function () {
  var _ref6 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee6(req, res, next) {
    var _req$cookies, result, _t5;
    return _regenerator["default"].wrap(function (_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          _context6.prev = 0;
          _context6.next = 1;
          return _userService.userService.refreshToken((_req$cookies = req.cookies) === null || _req$cookies === void 0 ? void 0 : _req$cookies.refreshToken);
        case 1:
          result = _context6.sent;
          res.cookie('accessToken', result.accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            maxAge: (0, _ms["default"])('14 days')
          });
          res.status(_httpStatusCodes.StatusCodes.OK).json(result);
          _context6.next = 3;
          break;
        case 2:
          _context6.prev = 2;
          _t5 = _context6["catch"](0);
          next(new _ApiError["default"](_httpStatusCodes.StatusCodes.UNAUTHORIZED, 'Please Sign In! (Error from refresh Token)'));
        case 3:
        case "end":
          return _context6.stop();
      }
    }, _callee6, null, [[0, 2]]);
  }));
  return function refreshToken(_x14, _x15, _x16) {
    return _ref6.apply(this, arguments);
  };
}();
var update = /*#__PURE__*/function () {
  var _ref7 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee7(req, res, next) {
    var userId, userAvatar, updatedUser, _t6;
    return _regenerator["default"].wrap(function (_context7) {
      while (1) switch (_context7.prev = _context7.next) {
        case 0:
          _context7.prev = 0;
          userId = req.jwtDecoded._id;
          userAvatar = req.file; // console.log("🚀 ~ update ~ userAvatar:", userAvatar)
          _context7.next = 1;
          return _userService.userService.update(userId, req.body, userAvatar);
        case 1:
          updatedUser = _context7.sent;
          res.status(_httpStatusCodes.StatusCodes.OK).json(updatedUser);
          _context7.next = 3;
          break;
        case 2:
          _context7.prev = 2;
          _t6 = _context7["catch"](0);
          next(_t6);
        case 3:
        case "end":
          return _context7.stop();
      }
    }, _callee7, null, [[0, 2]]);
  }));
  return function update(_x17, _x18, _x19) {
    return _ref7.apply(this, arguments);
  };
}();
var userController = exports.userController = {
  createNew: createNew,
  verifyAccount: verifyAccount,
  login: login,
  googleLogin: googleLogin,
  logout: logout,
  refreshToken: refreshToken,
  update: update
};