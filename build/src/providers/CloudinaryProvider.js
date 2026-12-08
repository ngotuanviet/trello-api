"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CloudinaryProvider = void 0;
var _cloudinary = _interopRequireDefault(require("cloudinary"));
var _streamifier = _interopRequireDefault(require("streamifier"));
var _environment = require("../config/environment");
/**
* Tài liệu tham khảo
* https://cloudinary.com/blog/node_js_file_upload_to_a_local_server_or_to_the_cloud
*/

// Bước cầu hình cloudinary, sử dụng v2 - version 2
var cloudinaryV2 = _cloudinary["default"].v2;
cloudinaryV2.config({
  cloud_name: _environment.env.CLOUDINARY_CLOUD_NAME,
  api_key: _environment.env.CLOUDINARY_API_KEY,
  api_secret: _environment.env.CLOUDINARY_API_SECRET
});
// Khởi tạo func thực hiện uploadfile lên cloudinary
var streamUpload = function streamUpload(fileBuffer, folderName) {
  return new Promise(function (resole, reject) {
    // Tạo một cái luồng stream upload lên cloudinary
    var stream = cloudinaryV2.uploader.upload_stream({
      folder: folderName
    }, function (err, result) {
      if (err) {
        console.log("🚀 ~ streamUpload ~ err:", err);
        reject(err);
      } else {
        resole(result);
      }
    });
    // thực hiện upload cái luồng trên bầng lib streamifier
    _streamifier["default"].createReadStream(fileBuffer).pipe(stream);
  });
};
var CloudinaryProvider = exports.CloudinaryProvider = {
  streamUpload: streamUpload
};