"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.GeminiProvider = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _genai = require("@google/genai");
var _httpStatusCodes = require("http-status-codes");
var _environment = require("../config/environment");
var _ApiError = _interopRequireDefault(require("../utils/ApiError"));
var cachedClient = null;
var cachedApiKey = null;
var getClient = function getClient() {
  if (!_environment.env.GEMINI_API_KEY) {
    throw new _ApiError["default"](_httpStatusCodes.StatusCodes.SERVICE_UNAVAILABLE, 'Gemini API key is not configured on the server.');
  }
  if (!cachedClient || cachedApiKey !== _environment.env.GEMINI_API_KEY) {
    cachedClient = new _genai.GoogleGenAI({
      apiKey: _environment.env.GEMINI_API_KEY
    });
    cachedApiKey = _environment.env.GEMINI_API_KEY;
  }
  return cachedClient;
};
var generateText = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(prompt) {
    var ai, response;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          ai = getClient();
          _context.next = 1;
          return ai.models.generateContent({
            model: _environment.env.GEMINI_MODEL,
            contents: prompt
          });
        case 1:
          response = _context.sent;
          return _context.abrupt("return", response.text || '');
        case 2:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return function generateText(_x) {
    return _ref.apply(this, arguments);
  };
}();
var generateStructuredJSON = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(prompt, responseSchema) {
    var ai, response, _t;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          ai = getClient();
          _context2.next = 1;
          return ai.models.generateContent({
            model: _environment.env.GEMINI_MODEL,
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
              responseSchema: responseSchema
            }
          });
        case 1:
          response = _context2.sent;
          if (response.text) {
            _context2.next = 2;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.BAD_GATEWAY, 'Gemini returned an empty response.');
        case 2:
          _context2.prev = 2;
          return _context2.abrupt("return", JSON.parse(response.text));
        case 3:
          _context2.prev = 3;
          _t = _context2["catch"](2);
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.BAD_GATEWAY, 'Failed to parse structured JSON from Gemini.');
        case 4:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[2, 3]]);
  }));
  return function generateStructuredJSON(_x2, _x3) {
    return _ref2.apply(this, arguments);
  };
}();
var GeminiProvider = exports.GeminiProvider = {
  generateText: generateText,
  generateStructuredJSON: generateStructuredJSON
};