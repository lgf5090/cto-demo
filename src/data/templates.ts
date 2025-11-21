import type { EmailTemplate } from "@/types/email";

export const emailTemplates: EmailTemplate[] = [
  {
    id: "welcome",
    name: "Welcome Email",
    subject: "Welcome to Our Service",
    body: "Hello,\n\nWelcome to our service! We're excited to have you on board.\n\nBest regards,\nThe Team",
    html: `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Welcome to Our Service</h2>
      <p>Hello,</p>
      <p>Welcome to our service! We're excited to have you on board.</p>
      <p style="margin-top: 30px;">Best regards,<br/>The Team</p>
    </div>`,
  },
  {
    id: "newsletter",
    name: "Newsletter",
    subject: "Our Latest Updates",
    body: "Hi there,\n\nHere are our latest updates and news.\n\nHappy reading!",
    html: `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Our Latest Updates</h2>
      <p>Hi there,</p>
      <p>Here are our latest updates and news.</p>
      <p>Happy reading!</p>
    </div>`,
  },
  {
    id: "notification",
    name: "Notification",
    subject: "Important Notification",
    body: "Dear User,\n\nThis is an important notification.\n\nThank you",
    html: `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #d32f2f;">Important Notification</h2>
      <p>Dear User,</p>
      <p>This is an important notification.</p>
      <p>Thank you</p>
    </div>`,
  },
  {
    id: "promotion",
    name: "Promotion",
    subject: "Special Offer Just for You!",
    body: "Dear Valued Customer,\n\nWe have a special offer for you. Don't miss out!\n\nShop now",
    html: `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #1976d2;">Special Offer Just for You!</h2>
      <p>Dear Valued Customer,</p>
      <p>We have a special offer for you. Don't miss out!</p>
      <p><strong>Shop now</strong></p>
    </div>`,
  },
];
