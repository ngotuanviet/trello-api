"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.userService = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _httpStatusCodes = require("http-status-codes");
var _userModel = require("../models/userModel");
var _ApiError = _interopRequireDefault(require("../utils/ApiError"));
var _bcrypt = _interopRequireDefault(require("bcrypt"));
var _uuid = require("uuid");
var _formatters = require("../utils/formatters");
var _constants = require("../utils/constants");
var _ResendProvider = require("../providers/ResendProvider");
var _JwtProvider = require("../providers/JwtProvider");
var _environment = require("../config/environment");
var _CloudinaryProvider = require("../providers/CloudinaryProvider");
var _googleAuthLibrary = require("google-auth-library");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2["default"])(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
var googleClient = new _googleAuthLibrary.OAuth2Client();
var createNew = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(reqBody, res, next) {
    var exitUser, nameFromEmail, newUser, createdUser, getNewUser, verificationLink, customSubject, htmlContent, _t;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 1;
          return _userModel.userModel.findOneByEmail(reqBody.email);
        case 1:
          exitUser = _context.sent;
          if (!exitUser) {
            _context.next = 2;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.CONFLICT, 'Email already exits!');
        case 2:
          // Tạo data để lưu vào Database
          // nameFromEmail: nếu email là ngotuanviet9@gmail.com thì username sẽ lấy là ngotuanviet
          nameFromEmail = reqBody.email.split('@')[0];
          newUser = {
            email: reqBody.email,
            password: _bcrypt["default"].hashSync(reqBody.password, 10),
            // Tham số thứ 2 thể hiện độ phức tạp, giá trị càng cao thì băng càng lâu
            username: nameFromEmail,
            displayName: nameFromEmail,
            // Mặc định để giống username khi đăng kí mới
            verifyToken: (0, _uuid.v4)()
          }; // Thực hiện lưu thông tin user vào DataBase
          _context.next = 3;
          return _userModel.userModel.createNew(newUser);
        case 3:
          createdUser = _context.sent;
          _context.next = 4;
          return _userModel.userModel.findOneById(createdUser.insertedId);
        case 4:
          getNewUser = _context.sent;
          verificationLink = "".concat(_constants.WEBSITE_DOMAIN, "/account/verification?email=").concat(getNewUser.email, "&token=").concat(getNewUser.verifyToken);
          customSubject = 'Trello Web: Please verify your email before using our services';
          htmlContent = "\n      <h3>Here is your verification link:</h3>\n      <h3>".concat(verificationLink, "</h3>\n      <h3>Sincerely,<br/> - Trello Web</h3>\n    "); // Gọi Provider gửi Emial
          _context.next = 5;
          return _ResendProvider.ResendProvider.sendEmail(getNewUser.email, customSubject, htmlContent);
        case 5:
          return _context.abrupt("return", (0, _formatters.pickUser)(getNewUser));
        case 6:
          _context.prev = 6;
          _t = _context["catch"](0);
          throw _t;
        case 7:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[0, 6]]);
  }));
  return function createNew(_x, _x2, _x3) {
    return _ref.apply(this, arguments);
  };
}();
var verifyAccount = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(reqBody) {
    var exitUser, updateData, updatedUser, _t2;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 1;
          return _userModel.userModel.findOneByEmail(reqBody.email);
        case 1:
          exitUser = _context2.sent;
          if (exitUser) {
            _context2.next = 2;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_FOUND, 'Account not found!');
        case 2:
          if (!exitUser.isActive) {
            _context2.next = 3;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_ACCEPTABLE, 'Your account is already active');
        case 3:
          if (!(reqBody.token !== exitUser.verifyToken)) {
            _context2.next = 4;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_ACCEPTABLE, 'Token is invalid!');
        case 4:
          // Nếu như mọi thứ oke  thì sẽ update thông tin user để verify tài khoản
          updateData = {
            isActive: true,
            verifyToken: null
          }; // Thực hiện thông tin update user
          _context2.next = 5;
          return _userModel.userModel.update(exitUser._id, updateData);
        case 5:
          updatedUser = _context2.sent;
          return _context2.abrupt("return", (0, _formatters.pickUser)(updatedUser));
        case 6:
          _context2.prev = 6;
          _t2 = _context2["catch"](0);
          throw _t2;
        case 7:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[0, 6]]);
  }));
  return function verifyAccount(_x4) {
    return _ref2.apply(this, arguments);
  };
}();
var login = /*#__PURE__*/function () {
  var _ref3 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee3(reqBody) {
    var exitUser, userInfo, accessToken, _refreshToken, _t3;
    return _regenerator["default"].wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 1;
          return _userModel.userModel.findOneByEmail(reqBody.email);
        case 1:
          exitUser = _context3.sent;
          if (exitUser) {
            _context3.next = 2;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_FOUND, 'Account not found!');
        case 2:
          if (exitUser.password) {
            _context3.next = 3;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_ACCEPTABLE, 'This account uses Google Sign-In. Please continue with Google.');
        case 3:
          if (_bcrypt["default"].compareSync(reqBody.password, exitUser.password)) {
            _context3.next = 4;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_ACCEPTABLE, 'Your Email or Password is incorrect!');
        case 4:
          if (exitUser.isActive) {
            _context3.next = 5;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_ACCEPTABLE, 'Your account is not active');
        case 5:
          // Nếu mọi thứ ok thì bắt đầu tạo Tokens đăng nhập để trả về cho phía FE
          // tạo Thông tin để đính kèm trong JWT Token bao gồm _id và email của user
          userInfo = {
            _id: exitUser._id,
            email: exitUser.email
          }; //Tạo ra 2 loại token, accessToken và refreshToken để trả về cho phía FE
          _context3.next = 6;
          return _JwtProvider.JwtProvider.generateToken(userInfo, _environment.env.ACCESS_SECRET_SIGNATURE,
          // 5
          _environment.env.ACCESS_TOKEN_LIFE);
        case 6:
          accessToken = _context3.sent;
          _context3.next = 7;
          return _JwtProvider.JwtProvider.generateToken(userInfo, _environment.env.REFRESH_SECRET_SIGNATURE, _environment.env.REFRESH_TOKEN_LIFE);
        case 7:
          _refreshToken = _context3.sent;
          return _context3.abrupt("return", _objectSpread({
            accessToken: accessToken,
            refreshToken: _refreshToken
          }, (0, _formatters.pickUser)(exitUser)));
        case 8:
          _context3.prev = 8;
          _t3 = _context3["catch"](0);
          throw _t3;
        case 9:
        case "end":
          return _context3.stop();
      }
    }, _callee3, null, [[0, 8]]);
  }));
  return function login(_x5) {
    return _ref3.apply(this, arguments);
  };
}();
var refreshToken = /*#__PURE__*/function () {
  var _ref4 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee4(_refreshToken2) {
    var refreshTokenDecoded, userInfo, accessToken, _t4;
    return _regenerator["default"].wrap(function (_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _context4.next = 1;
          return _JwtProvider.JwtProvider.verifyToken(_refreshToken2, _environment.env.REFRESH_SECRET_SIGNATURE);
        case 1:
          refreshTokenDecoded = _context4.sent;
          // Doạn này vì chúng ta chi lưu những thông tin unique và co định của user trong token rồi, vì vậy có thể 
          // lay luon tu decoded ra, tiet kiem query vào DB de lay data mới.
          userInfo = {
            _id: refreshTokenDecoded._id,
            email: refreshTokenDecoded.email
          }; // Tạo accessToken mới
          _context4.next = 2;
          return _JwtProvider.JwtProvider.generateToken(userInfo, _environment.env.ACCESS_SECRET_SIGNATURE,
          // 5 //5 s
          _environment.env.ACCESS_TOKEN_LIFE);
        case 2:
          accessToken = _context4.sent;
          return _context4.abrupt("return", {
            accessToken: accessToken
          });
        case 3:
          _context4.prev = 3;
          _t4 = _context4["catch"](0);
          throw _t4;
        case 4:
        case "end":
          return _context4.stop();
      }
    }, _callee4, null, [[0, 3]]);
  }));
  return function refreshToken(_x6) {
    return _ref4.apply(this, arguments);
  };
}();
var update = /*#__PURE__*/function () {
  var _ref5 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee5(id, reqBody, userAvatar) {
    var exitsUser, updateUser, uploadResult, _t5;
    return _regenerator["default"].wrap(function (_context5) {
      while (1) switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          _context5.next = 1;
          return _userModel.userModel.findOneById(id);
        case 1:
          exitsUser = _context5.sent;
          if (exitsUser) {
            _context5.next = 2;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_FOUND, 'Account not found');
        case 2:
          if (exitsUser.isActive) {
            _context5.next = 3;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_ACCEPTABLE, 'Your account is not active!');
        case 3:
          // Khởi tạo updated user ban đầu là empty
          updateUser = {}; // Trường hợp change Password
          if (!(reqBody.current_password && reqBody.new_password)) {
            _context5.next = 7;
            break;
          }
          if (exitsUser.password) {
            _context5.next = 4;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_ACCEPTABLE, 'Google accounts cannot change local password.');
        case 4:
          if (_bcrypt["default"].compareSync(reqBody.current_password, exitsUser.password)) {
            _context5.next = 5;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_ACCEPTABLE, 'Your Current Password is incorrect!');
        case 5:
          _context5.next = 6;
          return _userModel.userModel.update(exitsUser._id, {
            password: _bcrypt["default"].hashSync(reqBody.new_password, 10)
          });
        case 6:
          updateUser = _context5.sent;
          _context5.next = 12;
          break;
        case 7:
          if (!userAvatar) {
            _context5.next = 10;
            break;
          }
          _context5.next = 8;
          return _CloudinaryProvider.CloudinaryProvider.streamUpload(userAvatar.buffer, 'users');
        case 8:
          uploadResult = _context5.sent;
          _context5.next = 9;
          return _userModel.userModel.update(exitsUser._id, {
            avatar: uploadResult.secure_url
          });
        case 9:
          updateUser = _context5.sent;
          _context5.next = 12;
          break;
        case 10:
          _context5.next = 11;
          return _userModel.userModel.update(exitsUser._id, {
            displayName: reqBody.displayName
          });
        case 11:
          updateUser = _context5.sent;
        case 12:
          return _context5.abrupt("return", (0, _formatters.pickUser)(updateUser));
        case 13:
          _context5.prev = 13;
          _t5 = _context5["catch"](0);
          throw _t5;
        case 14:
        case "end":
          return _context5.stop();
      }
    }, _callee5, null, [[0, 13]]);
  }));
  return function update(_x7, _x8, _x9) {
    return _ref5.apply(this, arguments);
  };
}();
var googleLogin = /*#__PURE__*/function () {
  var _ref6 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee6(credential) {
    var ticket, payload, _ref7, email, name, picture, sub, email_verified, user, nameFromEmail, newUser, createdUser, updateData, userInfo, accessToken, _refreshToken3, _t6;
    return _regenerator["default"].wrap(function (_context6) {
      while (1) switch (_context6.prev = _context6.next) {
        case 0:
          _context6.prev = 0;
          if (_environment.env.GOOGLE_CLIENT_ID) {
            _context6.next = 1;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.SERVICE_UNAVAILABLE, 'Google Sign-In is not configured on the server.');
        case 1:
          _context6.next = 2;
          return googleClient.verifyIdToken({
            idToken: credential,
            audience: _environment.env.GOOGLE_CLIENT_ID
          })["catch"](function () {
            throw new _ApiError["default"](_httpStatusCodes.StatusCodes.UNAUTHORIZED, 'Invalid Google credential!');
          });
        case 2:
          ticket = _context6.sent;
          payload = ticket.getPayload();
          _ref7 = payload || {}, email = _ref7.email, name = _ref7.name, picture = _ref7.picture, sub = _ref7.sub, email_verified = _ref7.email_verified;
          if (!(!email || !email_verified)) {
            _context6.next = 3;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.UNAUTHORIZED, 'Google email is not verified!');
        case 3:
          _context6.next = 4;
          return _userModel.userModel.findOneByEmail(email);
        case 4:
          user = _context6.sent;
          if (user) {
            _context6.next = 7;
            break;
          }
          nameFromEmail = email.split('@')[0];
          newUser = {
            email: email,
            password: null,
            username: nameFromEmail,
            displayName: name || nameFromEmail,
            avatar: picture || null,
            authProvider: _userModel.userModel.AUTH_PROVIDERS.GOOGLE,
            googleId: sub,
            isActive: true,
            verifyToken: null
          };
          _context6.next = 5;
          return _userModel.userModel.createNew(newUser);
        case 5:
          createdUser = _context6.sent;
          _context6.next = 6;
          return _userModel.userModel.findOneById(createdUser.insertedId);
        case 6:
          user = _context6.sent;
          _context6.next = 9;
          break;
        case 7:
          updateData = {
            googleId: sub,
            isActive: true,
            verifyToken: null,
            updateAt: Date.now()
          };
          if (!user.avatar && picture) {
            updateData.avatar = picture;
          }
          _context6.next = 8;
          return _userModel.userModel.update(user._id, updateData);
        case 8:
          user = _context6.sent;
        case 9:
          userInfo = {
            _id: user._id,
            email: user.email
          };
          _context6.next = 10;
          return _JwtProvider.JwtProvider.generateToken(userInfo, _environment.env.ACCESS_SECRET_SIGNATURE, _environment.env.ACCESS_TOKEN_LIFE);
        case 10:
          accessToken = _context6.sent;
          _context6.next = 11;
          return _JwtProvider.JwtProvider.generateToken(userInfo, _environment.env.REFRESH_SECRET_SIGNATURE, _environment.env.REFRESH_TOKEN_LIFE);
        case 11:
          _refreshToken3 = _context6.sent;
          return _context6.abrupt("return", _objectSpread({
            accessToken: accessToken,
            refreshToken: _refreshToken3
          }, (0, _formatters.pickUser)(user)));
        case 12:
          _context6.prev = 12;
          _t6 = _context6["catch"](0);
          throw _t6;
        case 13:
        case "end":
          return _context6.stop();
      }
    }, _callee6, null, [[0, 12]]);
  }));
  return function googleLogin(_x0) {
    return _ref6.apply(this, arguments);
  };
}();
var userService = exports.userService = {
  createNew: createNew,
  verifyAccount: verifyAccount,
  login: login,
  googleLogin: googleLogin,
  refreshToken: refreshToken,
  update: update
};