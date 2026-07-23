import Mailgen from "mailgen";
import nodemailer from "nodemailer";

const sendEmail = async (options) => {
    const mailGenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Project Management App",
            link: "https://manageproject.com",
        },
    });

    const emailTextual = mailGenerator.generatePlaintext(
        options.mailgenContent
    );
    const emailHTML = mailGenerator.generate(options.mailgenContent);

    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS,
        },
    });

    const mail = {
        from: "mail.projectmanager@example.com",
        to: options.email,
        subject: options.subject,
        text: emailTextual,
        html: emailHTML,
    };

    try {
        await transporter.sendMail(mail);
    } catch (error) {
        console.error("Email service failed silently", error);
    }
};

const emailVerificationMailContent = (username, verificationUrl) => {
    return {
        body: {
            name: username,

            intro: "Welcome to our App! We are glad to have you on board.",

            action: {
                instructions:
                    "To verify your email please click on the button below.",

                button: {
                    color: "#742498ff",
                    text: "Verify your email",
                    link: verificationUrl,
                },
            },

            outro: "Need help, or have any questions? Reply to this email.",
        },
    };
};

const forgotPasswordMailgenContent = (username, verificationUrl) => {
    return {
        body: {
            name: username,

            intro: "You have requested to reset your password.",

            action: {
                instructions:
                    "Click on the button below to reset your password.",

                button: {
                    color: "#c1a3cfff",
                    text: "Reset your password",
                    link: verificationUrl,
                },
            },

            outro: "Need help, or have any questions? Reply to this email.",
        },
    };
};

export {
    emailVerificationMailContent,
    forgotPasswordMailgenContent,
    sendEmail,
};