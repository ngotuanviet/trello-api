"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.mapOrder = void 0;
var _toConsumableArray2 = _interopRequireDefault(require("@babel/runtime/helpers/toConsumableArray"));
var mapOrder = exports.mapOrder = function mapOrder(originalArray, orderArray, key) {
  if (!originalArray || !orderArray || !key) return [];
  var clonedArray = (0, _toConsumableArray2["default"])(originalArray);
  var orderedArray = clonedArray.sort(function (a, b) {
    return orderArray.indexOf(a[key]) - orderArray.indexOf(b[key]);
  });
  return orderedArray;
};