"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GET_DB = exports.CONNECT_DB = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _mongodb = require("mongodb");
var _environment = require("./environment.js");
var trelloDatabaseInstance = null;
var mongoClientInstance = new _mongodb.MongoClient(_environment.env.MONGODB_URL, {
  serverApi: {
    version: _mongodb.ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true
  },
  serverSelectionTimeoutMS: 5000
});
var CONNECT_DB = exports.CONNECT_DB = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee() {
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          if (!(!_environment.env.MONGODB_URL || !_environment.env.DATABASE_NAME)) {
            _context.next = 1;
            break;
          }
          throw new Error('Missing MongoDB environment variables');
        case 1:
          _context.next = 2;
          return mongoClientInstance.connect();
        case 2:
          trelloDatabaseInstance = mongoClientInstance.db(_environment.env.DATABASE_NAME);
        case 3:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return function CONNECT_DB() {
    return _ref.apply(this, arguments);
  };
}();
var GET_DB = exports.GET_DB = function GET_DB() {
  if (!trelloDatabaseInstance) throw new Error('Must connect to database first');
  return trelloDatabaseInstance;
};