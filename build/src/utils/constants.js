"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WHITELIST_DOMAINS = exports.WEBSITE_DOMAIN = exports.INVITATION_TYPES = exports.DEFAULT_PAGE = exports.DEFAULT_ITEMS_PER_PAGE = exports.CARD_MEMBER_ACTIONS = exports.BOARD_TYPES = exports.BOARD_INVITATION_STATUS = void 0;
var _environment = require("../config/environment");
var WHITELIST_DOMAINS = exports.WHITELIST_DOMAINS = ['http://localhost:5173', 'https://trello.ngotuanviet.id.vn', 'https://ngotuanviet.id.vn', 'https://www.ngotuanviet.id.vn', 'https://api.ngotuanviet.id.vn'
// Không cần localhost nữa vi o file config/cors đã luôn luôn cho phep môi trường
//dev(env.BUILD_MODE === 'dev')
// ... vv ví dụ sau này sẽ deploy lên domain chính thức ... vv
];
var BOARD_TYPES = exports.BOARD_TYPES = {
  PUBLIC: 'public',
  PRIVATE: 'private'
};
var WEBSITE_DOMAIN = exports.WEBSITE_DOMAIN = _environment.env.BUILD_MODE === 'production' ? _environment.env.DOMAIN_PRO : _environment.env.DOMAIN_DEV;
var DEFAULT_PAGE = exports.DEFAULT_PAGE = 1;
var DEFAULT_ITEMS_PER_PAGE = exports.DEFAULT_ITEMS_PER_PAGE = 12;
var INVITATION_TYPES = exports.INVITATION_TYPES = {
  BOARD_INVITATION: 'BOARD_INVITATION'
};
var BOARD_INVITATION_STATUS = exports.BOARD_INVITATION_STATUS = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  REJECTED: 'REJECTED'
};
var CARD_MEMBER_ACTIONS = exports.CARD_MEMBER_ACTIONS = {
  ADD: 'ADD',
  REMOVE: 'REMOVE'
};