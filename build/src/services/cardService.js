"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.cardService = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _httpStatusCodes = require("http-status-codes");
var _ApiError = _interopRequireDefault(require("../utils/ApiError.js"));
var _cardModel = require("../models/cardModel.js");
var _columnModel = require("../models/columnModel.js");
var _CloudinaryProvider = require("../providers/CloudinaryProvider.js");
var _constants = require("../utils/constants.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2["default"])(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
var createNew = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(reqBody) {
    var createCard, getCarDetail, _t;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 1;
          return _cardModel.cardModel.createNew(reqBody);
        case 1:
          createCard = _context.sent;
          _context.next = 2;
          return _cardModel.cardModel.findOneById(createCard.insertedId);
        case 2:
          getCarDetail = _context.sent;
          if (!getCarDetail) {
            _context.next = 3;
            break;
          }
          _context.next = 3;
          return _columnModel.columnModel.pushCardOrderIds(getCarDetail);
        case 3:
          return _context.abrupt("return", getCarDetail);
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
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(cardId, reqBody, cardCoverFile, userInfo) {
    var updateData, updatedCard, uploadResult, commentData, _t2;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          updateData = _objectSpread(_objectSpread({}, reqBody), {}, {
            updateAt: Date.now()
          });
          updatedCard = {};
          if (!cardCoverFile) {
            _context2.next = 3;
            break;
          }
          _context2.next = 1;
          return _CloudinaryProvider.CloudinaryProvider.streamUpload(cardCoverFile.buffer, 'card-covers');
        case 1:
          uploadResult = _context2.sent;
          _context2.next = 2;
          return _cardModel.cardModel.update(cardId, {
            cover: uploadResult.secure_url
          });
        case 2:
          updatedCard = _context2.sent;
          _context2.next = 9;
          break;
        case 3:
          if (!updateData.commentToAdd) {
            _context2.next = 5;
            break;
          }
          // Tạo dữ liệu trong comment để thêm vào DB, cần bổ sung thêm những field cần thiết
          commentData = _objectSpread(_objectSpread({
            userId: userInfo._id,
            userEmail: userInfo.email
          }, updateData.commentToAdd), {}, {
            commentedAt: Date.now()
          });
          _context2.next = 4;
          return _cardModel.cardModel.unshiftNewComment(cardId, commentData);
        case 4:
          updatedCard = _context2.sent;
          _context2.next = 9;
          break;
        case 5:
          if (!updateData.incomingMemberInfo) {
            _context2.next = 7;
            break;
          }
          _context2.next = 6;
          return _cardModel.cardModel.updateMembers(cardId, updateData.incomingMemberInfo);
        case 6:
          updatedCard = _context2.sent;
          _context2.next = 9;
          break;
        case 7:
          _context2.next = 8;
          return _cardModel.cardModel.update(cardId, updateData);
        case 8:
          updatedCard = _context2.sent;
        case 9:
          return _context2.abrupt("return", updatedCard);
        case 10:
          _context2.prev = 10;
          _t2 = _context2["catch"](0);
          throw _t2;
        case 11:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[0, 10]]);
  }));
  return function update(_x2, _x3, _x4, _x5) {
    return _ref2.apply(this, arguments);
  };
}();
var cardService = exports.cardService = {
  createNew: createNew,
  update: update
};