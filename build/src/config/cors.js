"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.corsOptions = void 0;
var _httpStatusCodes = require("http-status-codes");
var _environment = require("./environment");
var _ApiError = _interopRequireDefault(require("../utils/ApiError"));
var _constants = require("../utils/constants");
var corsOptions = exports.corsOptions = {
  origin: function origin(_origin, callback) {
    // Neu moi truờng la local dev thi cho qua luon
    if (_environment.env.BUILD_MODE === 'dev') {
      return callback(null, true);
    }
    // Ngược lại thì hiện tại code chúng ta đang làm còn 1 trường hợp là:
    // env.BUILD_MODE === 'production
    // Kiềm tra xem origin có phải là domain được chấp nhận hay không
    if (_constants.WHITELIST_DOMAINS.includes(_origin)) {
      return callback(null, true);
    }
    // Cuối cùng neu domain không được chắp nhận thì trả về tỗi
    return callback(new _ApiError["default"](_httpStatusCodes.StatusCodes.FORBIDDEN, "".concat(_origin, " not allowed by our CORS Policy")));
  },
  optionsSuccessStatus: 200,
  // Cho phép nhận cookies/credentials từ client
  credentials: true
};