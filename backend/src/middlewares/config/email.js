
// const nodemailer = require("nodemailer");

// // Create a test account or replace with real credentials.
// const transporter = nodemailer.createTransport({
//    host: "smtp.gmail.com",
//     port: 587,
//     secure: false, // true for port 465
//     auth: {
//         user: "prateekdhardwivedi10@gmail.com",
//         pass: "lgwutgefiysoesod", 
//     },
// });

// // Wrap in an async IIFE so we can use await.
// const sendEmail = (async () => {
//      try {
//         const info = await transporter.sendMail({
//             from: '"MKNIELIT" <prateekdhardwivedi10@gmail.com>',
//             to: "prateekdhardwivedi4@gmail.com",
//             subject: "Hello ✔",
//             text: "Hello world?",
//             html: "<b>Hello world?</b>",
//         });
//         console.log(info);
//     } catch (err) {
//         console.error("Error occurred:", err);
//     }

// })();


const nodemailer = require("nodemailer");

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
   host: "smtp.gmail.com",
    port: 587,
    secure: false, // true for port 465
    auth: {
        user: "prateekdhardwivedi10@gmail.com",
        pass: "", //f-password
    },
});

// Wrap in an async IIFE so we can use await.
const sendEmail = (async () => {
     try {
        const info = await transporter.sendMail({
            from: '"MKNIELIT" <prateekdhardwivedi10@gmail.com>',
            to: "prateekdhardwivedi4@gmail.com",
            subject: "Hello ✔",
            text: "Hello world?",
            html: "<b>Hello world?</b>",
        });
        console.log(info);
    } catch (err) {
        console.error("Error occurred:", err);
    }

})();
