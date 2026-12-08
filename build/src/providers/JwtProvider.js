"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JwtProvider = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _jsonwebtoken = _interopRequireDefault(require("jsonwebtoken"));
/**
 * *Function tạo mới một . token - Cần -3- tham số đầu vào
*userInfo: Những thông tin-muốn đính-kèm vào token
*. secretSignature: Chữ ký bi một (dạng một chuoi string ngau nhien) tren docs thi de ten là privatekey tủy
đều được
*tokenLife: Thời-gian sống của token
 */
var generateToken = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(userInfo, secretSignature, tokenLife) {
    var _t;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          return _context.abrupt("return", _jsonwebtoken["default"].sign(userInfo, secretSignature, {
            expiresIn: tokenLife,
            algorithm: 'HS256'
          }));
        case 1:
          _context.prev = 1;
          _t = _context["catch"](0);
          throw new Error(_t);
        case 2:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[0, 1]]);
  }));
  return function generateToken(_x, _x2, _x3) {
    return _ref.apply(this, arguments);
  };
}();
var verifyToken = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(token, secretSignature) {
    var _t2;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          return _context2.abrupt("return", _jsonwebtoken["default"].verify(token, secretSignature));
        case 1:
          _context2.prev = 1;
          _t2 = _context2["catch"](0);
          throw new Error(_t2);
        case 2:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[0, 1]]);
  }));
  return function verifyToken(_x4, _x5) {
    return _ref2.apply(this, arguments);
  };
}();
var JwtProvider = exports.JwtProvider = {
  generateToken: generateToken,
  verifyToken: verifyToken
};