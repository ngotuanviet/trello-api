"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.multerUploadMiddleware = void 0;
var _httpStatusCodes = require("http-status-codes");
var _multer = _interopRequireDefault(require("multer"));
var _ApiError = _interopRequireDefault(require("../utils/ApiError"));
var _validators = require("../utils/validators");
/**
 *   Hầu hết những thứ bên dưới đều có ở docs của multer, chỉ là anh tổ chức lại sao cho khoa học và gọn
gàng nhất có thể
* https://www.npmjs.com/package/multer
*/
// Function Kiểm tra loại file nào được chấp nhận
var customFileFilter = function customFileFilter(req, file, callBack) {
  // console.log('Multer File:', file);
  // đối với multer kiểm tra kiểu file thì sử dụng dụng mimetype
  if (!_validators.ALLOW_COMMON_FILE_TYPES.includes(file.mimetype)) {
    var errorMessage = 'File type is invalid. Only accept jpg, jpeg and png';
    return callBack(new _ApiError["default"](_httpStatusCodes.StatusCodes.UNPROCESSABLE_ENTITY, errorMessage), null);
  }
  // nếu như kiểu file hợp lệ 
  return callBack(null, true);
};
// Khởi tạo func upload được bọc bởi multer
var upload = (0, _multer["default"])({
  limits: {
    fileSize: _validators.LIMIT_COMMON_FILE_SIZE
  },
  fileFilter: customFileFilter
});
var multerUploadMiddleware = exports.multerUploadMiddleware = {
  upload: upload
};