"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.invitationService = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _toConsumableArray2 = _interopRequireDefault(require("@babel/runtime/helpers/toConsumableArray"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _userModel = require("../models/userModel");
var _formatters = require("../utils/formatters");
var _httpStatusCodes = require("http-status-codes");
var _ApiError = _interopRequireDefault(require("../utils/ApiError"));
var _boardModel = require("../models/boardModel");
var _invitationModel = require("../models/invitationModel");
var _constants = require("../utils/constants");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2["default"])(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
var createNewBoardInvitation = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(reqBody, inviterId) {
    var inviter, invitee, board, newInvitationData, createdInvitation, getInvitation, resInvitation, _t;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 1;
          return _userModel.userModel.findOneById(inviterId);
        case 1:
          inviter = _context.sent;
          _context.next = 2;
          return _userModel.userModel.findOneByEmail(reqBody.inviteeEmail);
        case 2:
          invitee = _context.sent;
          _context.next = 3;
          return _boardModel.boardModel.findOneById(reqBody.boardId);
        case 3:
          board = _context.sent;
          if (!(!invitee || !inviter || !board)) {
            _context.next = 4;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_FOUND, 'Inviter, Invitee or Board not found!');
        case 4:
          // Tạo data cần thiết để lưu vào trong DB
          // Có the thu bo hoặc lam sai lech type, boardInvitation, status de test xem Model validate ok chưa.
          newInvitationData = {
            inviterId: inviterId,
            inviteeId: invitee._id.toString(),
            // chuyen từ ObjectId về String vì sang bên Model có check lại data ở hàm create
            type: _constants.INVITATION_TYPES.BOARD_INVITATION,
            boardInvitation: {
              boardId: board._id.toString(),
              status: _constants.BOARD_INVITATION_STATUS.PENDING // Default giá trị là Pending
            }
          }; // Gọi sang Model để lưu vào DB
          _context.next = 5;
          return _invitationModel.invitationModel.createNewBoardInvitation(newInvitationData);
        case 5:
          createdInvitation = _context.sent;
          _context.next = 6;
          return _invitationModel.invitationModel.findOneById(createdInvitation.insertedId);
        case 6:
          getInvitation = _context.sent;
          // Ngoài thông tin của cái board invitation mới tạo thì trả về đủ cả luôn board, inviter, invitee cho FE thoải mái xử lý.
          resInvitation = _objectSpread(_objectSpread({}, getInvitation), {}, {
            board: board,
            inviter: (0, _formatters.pickUser)(inviter),
            invitee: (0, _formatters.pickUser)(invitee)
          });
          return _context.abrupt("return", resInvitation);
        case 7:
          _context.prev = 7;
          _t = _context["catch"](0);
          throw _t;
        case 8:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[0, 7]]);
  }));
  return function createNewBoardInvitation(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();
var getInvitations = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(userId) {
    var _getInvitations, resInvitation, _t2;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 1;
          return _invitationModel.invitationModel.findByUser(userId);
        case 1:
          _getInvitations = _context2.sent;
          // console.log("🚀 ~ getInvitations ~ getInvitations:", getInvitations)
          // Vì các dữ liệu inviter, invite và board là đang ở giá trị mảng 1 phần tử nếu lấy ra được nên chúng ta biến đồi nó về Json Object trước khi trả về
          resInvitation = _getInvitations.map(function (i) {
            return _objectSpread(_objectSpread({}, i), {}, {
              inviter: i.inviter[0] || {},
              invitee: i.invitee[0] || {},
              board: i.board[0] || {}
            });
          }); // console.log(resInvitation);
          return _context2.abrupt("return", resInvitation || []);
        case 2:
          _context2.prev = 2;
          _t2 = _context2["catch"](0);
          throw _t2;
        case 3:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[0, 2]]);
  }));
  return function getInvitations(_x3) {
    return _ref2.apply(this, arguments);
  };
}();
var updateBoardInvitation = /*#__PURE__*/function () {
  var _ref3 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee3(userId, invitationId, status) {
    var getInvitation, boardId, getBoard, boardOwnerAndMemberIds, updateData, updatedInvitation, _t3;
    return _regenerator["default"].wrap(function (_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 1;
          return _invitationModel.invitationModel.findOneById(invitationId);
        case 1:
          getInvitation = _context3.sent;
          if (getInvitation) {
            _context3.next = 2;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_FOUND, 'Invitation not found!');
        case 2:
          // Sau khi có Invitaion rồi thì lây full thông tin của board
          boardId = getInvitation.boardInvitation.boardId;
          _context3.next = 3;
          return _boardModel.boardModel.findOneById(boardId);
        case 3:
          getBoard = _context3.sent;
          if (getBoard) {
            _context3.next = 4;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_FOUND, 'Board not found!');
        case 4:
          // Kiểm tra xem nếu status là ACCEPTED join board mà cái thằng user (invitee) đã là owner hoặc member của board rồi thì trả về thông báo lỗi luôn.
          // Note: 2 mång memberIds và ownerIds của board nó đang là kiểu dữ liệu ObjectId nên cho nó về String hết luôn đe checkl
          boardOwnerAndMemberIds = [].concat((0, _toConsumableArray2["default"])(getBoard.ownerIds), (0, _toConsumableArray2["default"])(getBoard.memberIds)).toString();
          if (!(status === _constants.BOARD_INVITATION_STATUS.ACCEPTED && boardOwnerAndMemberIds.includes(userId))) {
            _context3.next = 5;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_ACCEPTABLE, 'You Are already a member of this board');
        case 5:
          // Tạo dữ liệu để update  bản ghi Invitation
          updateData = {
            boardInvitation: _objectSpread(_objectSpread({}, getInvitation.boardInvitation), {}, {
              status: status // status ACCEPTED hoặc REJECTED do người dùn gửil lên
            })
          }; // B1: cập nhật status trong bản ghi Invitation
          _context3.next = 6;
          return _invitationModel.invitationModel.update(invitationId, updateData);
        case 6:
          updatedInvitation = _context3.sent;
          if (!(updatedInvitation.boardInvitation.status === _constants.BOARD_INVITATION_STATUS.ACCEPTED)) {
            _context3.next = 7;
            break;
          }
          _context3.next = 7;
          return _boardModel.boardModel.pushMemberIds(boardId, userId);
        case 7:
          return _context3.abrupt("return", updatedInvitation);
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
  return function updateBoardInvitation(_x4, _x5, _x6) {
    return _ref3.apply(this, arguments);
  };
}();
var invitationService = exports.invitationService = {
  createNewBoardInvitation: createNewBoardInvitation,
  getInvitations: getInvitations,
  updateBoardInvitation: updateBoardInvitation
};