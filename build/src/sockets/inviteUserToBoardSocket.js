"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.inviteUserToBoardSocket = void 0;
// Param socket sẽ được lấy từ thư viện socket io
var inviteUserToBoardSocket = exports.inviteUserToBoardSocket = function inviteUserToBoardSocket(socket) {
  // Lắng nghe sự kiện mà client emit lên có tên là FE_USER_INVITED_TO_BOARD
  socket.on('FE_USER_INVITED_TO_BOARD', function (invitation) {
    // Cách làm nhanh & đơn giản nhất: Emit ngược lại một sự kiện về cho mọi client khác (ngoại trừ chính cái thằng gửi request lên), rồi đề phía FE check
    // Broardcast gửi tất cả người khác trừ người gửi
    socket.broadcast.emit('BE_USER_INVITED_TO_BOARD', invitation);
  });
};