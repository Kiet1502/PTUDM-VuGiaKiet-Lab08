const nodemailer = require("nodemailer");

// Cấu hình chuẩn cho Mailtrap Sandbox
const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    secure: false, 
    auth: {
        user: "2958c2616d9161", // Username lấy từ Mailtrap của bạn
        pass: "2fb372cfe4a5cc", // Bạn hãy copy password từ Mailtrap
    },
});

module.exports = {
    sendMail: async function (to, url) {
        await transporter.sendMail({
            from: '"Hệ Thống" <admin@hehehe.com>',
            to: to,
            subject: "Reset Password",
            text: "Vui lòng nhấn vào link để đổi mật khẩu", 
            html: `<p>Vui lòng nhấn vào <a href="${url}">đây</a> để đổi mật khẩu</p>`, 
        });
    },
    sendPasswordMail: async function (to, username, password) {
        await transporter.sendMail({
            from: '"Hệ Thống" <admin@hehehe.com>',
            to: to,
            subject: "Thông tin tài khoản đăng nhập mới",
            text: `Xin chào ${username},\n\nTài khoản của bạn đã được tạo thành công. Mật khẩu của bạn là: ${password}`,
            html: `<p>Xin chào <b>${username}</b>,</p><p>Tài khoản của bạn đã được tạo thành công.</p><p>Mật khẩu của bạn là: <b>${password}</b></p>`,
        });
    }
}