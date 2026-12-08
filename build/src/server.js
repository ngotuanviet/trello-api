"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _express = _interopRequireDefault(require("express"));
var _asyncExitHook = _interopRequireDefault(require("async-exit-hook"));
var _mongodb = require("./config/mongodb.js");
var _environment = require("./config/environment.js");
var _index = require("./routes/v1/index.js");
var _errorHandlingMiddleware = require("./middlewares/errorHandlingMiddleware.js");
var _cors = _interopRequireDefault(require("cors"));
var _promises = _interopRequireDefault(require("node:dns/promises"));
var _cors2 = require("./config/cors.js");
var _cookieParser = _interopRequireDefault(require("cookie-parser"));
var _socket = _interopRequireDefault(require("socket.io"));
var _http = _interopRequireDefault(require("http"));
var _inviteUserToBoardSocket = require("./sockets/inviteUserToBoardSocket.js");
var app = (0, _express["default"])();
// Xử lý socket real-time voi gói socket.io
// https://socket.io/get-started/chat/#integrating-socketio

_promises["default"].setServers(['1.1.1.1', '1.0.0.1']);
app.use((0, _cors["default"])(_cors2.corsOptions));
app.use(_express["default"].json());
// Cấu hinh cookie parser
app.use((0, _cookieParser["default"])());
var START_SERVER = function START_SERVER() {
  // Fix cache from disk của expressJS
  app.use(function (req, res, next) {
    res.set('Cache-Control', 'no-store');
    next();
  });
  app.get('/', function (req, res) {
    res.send({
      message: 'Thành công'
    });
  });
  app.use('/v1', _index.APIs_V1);
  // Middleware xử lý lỗi tập trung
  app.use(_errorHandlingMiddleware.errorHandlingMiddleware);

  // Tạo 1 server mới bọc app express để làm real-time với socket.io
  var server = _http["default"].createServer(app);
  // Khởi tạo biến io với server và cors
  var io = (0, _socket["default"])(server, {
    cors: _cors2.corsOptions
  });
  io.on('connection', function (socket) {
    // Gọi các socket tuỳ theo tính năng ở đây.
    (0, _inviteUserToBoardSocket.inviteUserToBoardSocket)(socket);
  });
  if (_environment.env.BUILD_MODE === 'production') {
    // Dùng server.listen thay vì app.listen vì lúc này server đã bao gom express app và dã config socket.io
    server.listen(_environment.env.PORT, function () {
      // eslint-disable-next-line no-console, indent
      console.log("L\u1EAFng nghe \u1EDF c\u1ED5ng:".concat(process.env.PORT));
    });
  } else {
    server.listen(_environment.env.PORT, function () {
      // eslint-disable-next-line no-console, indent
      console.log("Dev: L\u1EAFng nghe \u1EDF c\u1ED5ng ".concat(_environment.env.HOSTNAME, ":").concat(process.env.PORT));
    });
  }
  (0, _asyncExitHook["default"])(function () {
    console.log('Exiting app');
  });
};
(0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee() {
  var _t;
  return _regenerator["default"].wrap(function (_context) {
    while (1) switch (_context.prev = _context.next) {
      case 0:
        _context.prev = 0;
        console.log('1. Connecting to MongoDB');
        _context.next = 1;
        return (0, _mongodb.CONNECT_DB)();
      case 1:
        console.log('2. Connected to MongoDB');
        START_SERVER();
        _context.next = 3;
        break;
      case 2:
        _context.prev = 2;
        _t = _context["catch"](0);
        console.error(_t);
        process.exit(0);
      case 3:
      case "end":
        return _context.stop();
    }
  }, _callee, null, [[0, 2]]);
}))();