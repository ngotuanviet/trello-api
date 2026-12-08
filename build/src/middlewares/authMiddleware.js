"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.authMiddleware = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _httpStatusCodes = require("http-status-codes");
var _environment = require("../config/environment");
var _JwtProvider = require("../providers/JwtProvider");
var _ApiError = _interopRequireDefault(require("../utils/ApiError"));
var isAuthorized = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(req, res, next) {
    var _req$cookies;
    var clientAccessToken, accessTokenDecoded, _error$message, _t;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          // Lấy accessToken nằm trong request cookies phía client ~ withCredentials trong file authorizeAxios
          clientAccessToken = (_req$cookies = req.cookies) === null || _req$cookies === void 0 ? void 0 : _req$cookies.accessToken; // Nếu như cái clientAccessToken không tồn tại thì trả về lỗi luôn
          if (clientAccessToken) {
            _context.next = 1;
            break;
          }
          next(new _ApiError["default"](_httpStatusCodes.StatusCodes.UNAUTHORIZED, 'Unauthorized! (token not found!)'));
          return _context.abrupt("return");
        case 1:
          _context.prev = 1;
          _context.next = 2;
          return _JwtProvider.JwtProvider.verifyToken(clientAccessToken, _environment.env.ACCESS_SECRET_SIGNATURE);
        case 2:
          accessTokenDecoded = _context.sent;
          // console.log(accessTokenDecoded);

          // Bước 02: Quan trọng: Nều như cái token hợp tệ, thì gễ cần phải lưu thông tin giải mã được vào cái req. jwtDecoded, de su dung cho cac tang can x ty o phia sau
          req.jwtDecoded = accessTokenDecoded;
          // Buớc 03: Cho phép cái request di tiếp
          next();
          _context.next = 4;
          break;
        case 3:
          _context.prev = 3;
          _t = _context["catch"](1);
          if (!(_t !== null && _t !== void 0 && (_error$message = _t.message) !== null && _error$message !== void 0 && _error$message.includes('jwt expired'))) {
            _context.next = 4;
            break;
          }
          next(new _ApiError["default"](_httpStatusCodes.StatusCodes.GONE, 'Need to refresh token'));
          return _context.abrupt("return");
        case 4:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[1, 3]]);
  }));
  return function isAuthorized(_x, _x2, _x3) {
    return _ref.apply(this, arguments);
  };
}();
var authMiddleware = exports.authMiddleware = {
  isAuthorized: isAuthorized
};