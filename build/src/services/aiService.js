"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.aiService = void 0;
var _regenerator = _interopRequireDefault(require("@babel/runtime/regenerator"));
var _asyncToGenerator2 = _interopRequireDefault(require("@babel/runtime/helpers/asyncToGenerator"));
var _genai = require("@google/genai");
var _httpStatusCodes = require("http-status-codes");
var _boardModel = require("../models/boardModel");
var _cardModel = require("../models/cardModel");
var _columnModel = require("../models/columnModel");
var _GeminiProvider = require("../providers/GeminiProvider");
var _ApiError = _interopRequireDefault(require("../utils/ApiError"));
var _constants = require("../utils/constants");
var _formatters = require("../utils/formatters");
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var clampText = function clampText(value, fallback, minLen, maxLen) {
  var cleaned = typeof value === 'string' ? value.trim() : '';
  var text = cleaned.length >= minLen ? cleaned : fallback;
  if (text.length > maxLen) {
    text = text.slice(0, maxLen).trim();
  }
  if (text.length < minLen) {
    text = fallback.slice(0, maxLen);
  }
  return text;
};
var generateBoard = /*#__PURE__*/function () {
  var _ref = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee(userId, reqBody) {
    var prompt, _reqBody$type, type, responseSchema, aiPrompt, generated, boardTitle, boardDescription, boardSlug, createdBoardResult, newBoardId, columnsData, _iterator, _step, col, columnTitle, createdColResult, newColumnId, cardsData, _iterator2, _step2, card, cardTitle, cardPayload, createdCardResult, newCardId, _t, _t2;
    return _regenerator["default"].wrap(function (_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          prompt = reqBody.prompt, _reqBody$type = reqBody.type, type = _reqBody$type === void 0 ? _constants.BOARD_TYPES.PRIVATE : _reqBody$type;
          responseSchema = {
            type: _genai.Type.OBJECT,
            properties: {
              title: {
                type: _genai.Type.STRING,
                description: 'Concise board title between 3 and 45 characters'
              },
              description: {
                type: _genai.Type.STRING,
                description: 'Board summary between 10 and 200 characters'
              },
              columns: {
                type: _genai.Type.ARRAY,
                description: 'List of 3 to 5 Kanban columns',
                items: {
                  type: _genai.Type.OBJECT,
                  properties: {
                    title: {
                      type: _genai.Type.STRING,
                      description: 'Column title between 3 and 40 characters'
                    },
                    cards: {
                      type: _genai.Type.ARRAY,
                      description: 'List of 2 to 5 actionable cards in this column',
                      items: {
                        type: _genai.Type.OBJECT,
                        properties: {
                          title: {
                            type: _genai.Type.STRING,
                            description: 'Actionable card title between 3 and 45 characters'
                          },
                          description: {
                            type: _genai.Type.STRING,
                            description: 'Detailed Markdown task description'
                          }
                        },
                        required: ['title', 'description']
                      }
                    }
                  },
                  required: ['title', 'cards']
                }
              }
            },
            required: ['title', 'description', 'columns']
          };
          aiPrompt = "You are an expert project manager and Agile coach.\nCreate a practical Kanban board plan for the following request:\n\"".concat(prompt, "\"\n\nRules:\n- Respond in the same language as the user's request.\n- Keep board title <= 45 characters, column titles <= 40 characters, and card titles <= 45 characters.\n- Create 3 to 5 logical workflow columns and 2 to 5 actionable cards per column.\n- Write helpful Markdown descriptions for each card.");
          _context.next = 1;
          return _GeminiProvider.GeminiProvider.generateStructuredJSON(aiPrompt, responseSchema);
        case 1:
          generated = _context.sent;
          boardTitle = clampText(generated === null || generated === void 0 ? void 0 : generated.title, 'AI Generated Board', 3, 50);
          boardDescription = clampText(generated === null || generated === void 0 ? void 0 : generated.description, 'Board generated by Gemini AI', 3, 255);
          boardSlug = clampText((0, _formatters.slugify)(boardTitle), 'ai-generated-board', 3, 100);
          _context.next = 2;
          return _boardModel.boardModel.createNew(userId, {
            title: boardTitle,
            slug: boardSlug,
            description: boardDescription,
            type: type
          });
        case 2:
          createdBoardResult = _context.sent;
          newBoardId = createdBoardResult.insertedId.toString();
          columnsData = Array.isArray(generated === null || generated === void 0 ? void 0 : generated.columns) ? generated.columns.slice(0, 6) : [];
          _iterator = _createForOfIteratorHelper(columnsData);
          _context.prev = 3;
          _iterator.s();
        case 4:
          if ((_step = _iterator.n()).done) {
            _context.next = 15;
            break;
          }
          col = _step.value;
          columnTitle = clampText(col === null || col === void 0 ? void 0 : col.title, 'To Do', 3, 50);
          _context.next = 5;
          return _columnModel.columnModel.createNew({
            boardId: newBoardId,
            title: columnTitle
          });
        case 5:
          createdColResult = _context.sent;
          newColumnId = createdColResult.insertedId.toString();
          _context.next = 6;
          return _boardModel.boardModel.pushColumnOrderIds({
            _id: newColumnId,
            boardId: newBoardId
          });
        case 6:
          cardsData = Array.isArray(col === null || col === void 0 ? void 0 : col.cards) ? col.cards.slice(0, 8) : [];
          _iterator2 = _createForOfIteratorHelper(cardsData);
          _context.prev = 7;
          _iterator2.s();
        case 8:
          if ((_step2 = _iterator2.n()).done) {
            _context.next = 11;
            break;
          }
          card = _step2.value;
          cardTitle = clampText(card === null || card === void 0 ? void 0 : card.title, 'New Task', 3, 50);
          cardPayload = {
            boardId: newBoardId,
            columnId: newColumnId,
            title: cardTitle
          };
          if (typeof (card === null || card === void 0 ? void 0 : card.description) === 'string' && card.description.trim().length > 0) {
            cardPayload.description = card.description.trim();
          }
          _context.next = 9;
          return _cardModel.cardModel.createNew(cardPayload);
        case 9:
          createdCardResult = _context.sent;
          newCardId = createdCardResult.insertedId.toString();
          _context.next = 10;
          return _columnModel.columnModel.pushCardOrderIds({
            _id: newCardId,
            columnId: newColumnId
          });
        case 10:
          _context.next = 8;
          break;
        case 11:
          _context.next = 13;
          break;
        case 12:
          _context.prev = 12;
          _t = _context["catch"](7);
          _iterator2.e(_t);
        case 13:
          _context.prev = 13;
          _iterator2.f();
          return _context.finish(13);
        case 14:
          _context.next = 4;
          break;
        case 15:
          _context.next = 17;
          break;
        case 16:
          _context.prev = 16;
          _t2 = _context["catch"](3);
          _iterator.e(_t2);
        case 17:
          _context.prev = 17;
          _iterator.f();
          return _context.finish(17);
        case 18:
          _context.next = 19;
          return _boardModel.boardModel.findOneById(newBoardId);
        case 19:
          return _context.abrupt("return", _context.sent);
        case 20:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[3, 16, 17, 18], [7, 12, 13, 14]]);
  }));
  return function generateBoard(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();
var cardAssistant = /*#__PURE__*/function () {
  var _ref2 = (0, _asyncToGenerator2["default"])(/*#__PURE__*/_regenerator["default"].mark(function _callee2(userId, reqBody) {
    var cardId, action, extraInstruction, card, board, extraNote, aiPrompt, formattedComments, result;
    return _regenerator["default"].wrap(function (_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          cardId = reqBody.cardId, action = reqBody.action, extraInstruction = reqBody.extraInstruction;
          _context2.next = 1;
          return _cardModel.cardModel.findOneById(cardId);
        case 1:
          card = _context2.sent;
          if (card) {
            _context2.next = 2;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.NOT_FOUND, 'Card not found!');
        case 2:
          _context2.next = 3;
          return _boardModel.boardModel.getDetails(userId, card.boardId.toString());
        case 3:
          board = _context2.sent;
          if (board) {
            _context2.next = 4;
            break;
          }
          throw new _ApiError["default"](_httpStatusCodes.StatusCodes.FORBIDDEN, 'You do not have permission to access this card!');
        case 4:
          extraNote = extraInstruction !== null && extraInstruction !== void 0 && extraInstruction.trim() ? "\nAdditional instruction: ".concat(extraInstruction.trim()) : '';
          aiPrompt = '';
          if (!(action === 'improve_description')) {
            _context2.next = 5;
            break;
          }
          aiPrompt = "You are a helpful product and engineering assistant.\nWrite or refine a clear, concise Markdown description for this Trello card.\nRespond in the same language as the card title/description.\nInclude sections: **Goal**, **Steps**, and **Acceptance Criteria**.\n\nBoard: ".concat(board.title, "\nCard Title: ").concat(card.title, "\nCurrent Description: ").concat(card.description || '(empty)').concat(extraNote, "\n\nReturn only the Markdown content without wrapping it in triple backticks.");
          _context2.next = 8;
          break;
        case 5:
          if (!(action === 'suggest_subtasks')) {
            _context2.next = 6;
            break;
          }
          aiPrompt = "You are a project management assistant.\nBreak down the following Trello card into 4 to 8 concrete, actionable subtasks formatted as a Markdown checklist (- [ ] ...).\nRespond in the same language as the card title/description.\n\nBoard: ".concat(board.title, "\nCard Title: ").concat(card.title, "\nCurrent Description: ").concat(card.description || '(empty)').concat(extraNote, "\n\nReturn only the Markdown checklist items.");
          _context2.next = 8;
          break;
        case 6:
          if (!(action === 'summarize_comments')) {
            _context2.next = 8;
            break;
          }
          if (!(!card.comments || card.comments.length === 0)) {
            _context2.next = 7;
            break;
          }
          return _context2.abrupt("return", {
            action: action,
            result: 'This card has no comments to summarize yet.'
          });
        case 7:
          formattedComments = card.comments.map(function (c) {
            return "- ".concat(c.userDisplayName || c.userEmail || 'Member', ": ").concat(c.content);
          }).join('\n');
          aiPrompt = "Summarize the discussion comments on this Trello card.\nRespond in the same language as the comments/card title.\nHighlight: **Key Points**, **Decisions Made**, and **Next Actions**.\n\nCard Title: ".concat(card.title, "\nComments:\n").concat(formattedComments).concat(extraNote);
        case 8:
          _context2.next = 9;
          return _GeminiProvider.GeminiProvider.generateText(aiPrompt);
        case 9:
          result = _context2.sent;
          return _context2.abrupt("return", {
            action: action,
            result: result.trim()
          });
        case 10:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }));
  return function cardAssistant(_x3, _x4) {
    return _ref2.apply(this, arguments);
  };
}();
var aiService = exports.aiService = {
  generateBoard: generateBoard,
  cardAssistant: cardAssistant
};