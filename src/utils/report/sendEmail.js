// @ts-check
const nodeoutlook = require("nodejs-nodemailer-outlook");

function sendEmailReport() {
  nodeoutlook.sendEmail({
    auth: {
      user: "xxxxx",
      pass: "password",
    },
    from: "emailid",
    to: "emailid",
    subject: "subject",
    html: "<b>Pls open attached HTML file</b>",
    replyTo: "saad.rzq@gmail.com",
    attachments: [
      { filename: "index.html", path: "../../../playwright-report/index.html" },
    ],
    onError: (e) => console.log(e),
    onSuccess: (i) => console.log(i),
  });
}

// sendEmailReport(); // Uncomment to use

module.exports = { sendEmailReport };
