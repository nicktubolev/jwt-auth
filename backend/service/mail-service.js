const nodemailer = require("nodemailer");

class MailService {
  constructor() {
    {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    }
  }

  async sendActivationMail(to, link) {
    await this.transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject: `Activation of account on out site ${process.env.API_URL}`,
      text: "",
      html: ` 
          <div>
            <h1>For activation your account follow the link below</h2>
            <a href="${link}">activate</a> 
          </div>
          `,
    });
  }
}

module.exports = new MailService();
