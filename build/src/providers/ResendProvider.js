"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ResendProvider = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _environment = require("../config/environment");
var _resend = require("resend");
var sendEmail = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(recipientEmail, customSubject, htmlContent) {
    var resend;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          resend = new _resend.Resend(_environment.env.RESEND_APIKEY);
          _context.next = 1;
          return resend.emails.send({
            from: 'Trello Web <onboarding@ngotuanviet.id.vn>',
            to: recipientEmail,
            subject: customSubject,
            html: htmlContent
          });
        case 1:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return function sendEmail(_x, _x2, _x3) {
    return _ref.apply(this, arguments);
  };
}();
var ResendProvider = exports.ResendProvider = {
  sendEmail: sendEmail
};