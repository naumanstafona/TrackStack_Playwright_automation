import { simpleParser } from 'mailparser';
import imaps from 'imap-simple';
import dotenv from 'dotenv';

dotenv.config();

export class GmailOtpReader {
  private email: string;
  private password: string;
  private sender: string;

  constructor(senderEmail: string) {
    this.email = "nauman@trackstack.app";
    this.password = "BasketBall@2025";
    this.sender = senderEmail;
  }

  async getLatestOtp(): Promise<string | null> {
    const config = {
      imap: {
        user: this.email,
        password: this.password,
        host: 'imap.gmail.com',
        port: 993,
        tls: true,
        authTimeout: 10000,
      },
    };

    const connection = await imaps.connect(config);
    await connection.openBox('INBOX');

    await new Promise(resolve => setTimeout(resolve, 10000)); // wait for email to arrive

    const searchCriteria = ['UNSEEN', ['FROM', this.sender]];
    const fetchOptions = {
      bodies: ['HEADER', 'TEXT'],
      markSeen: true,
    };

    const messages = await connection.search(searchCriteria, fetchOptions);
    if (!messages.length) return null;

    const lastMessage = messages[messages.length - 1];
    const textPart = lastMessage.parts?.find((part: any) => part.which === 'TEXT');

    if (!textPart?.body) return null;

    const parsed = await simpleParser(textPart.body);
    const otpMatch = parsed.text?.match(/\b\d{6}\b/);

    return otpMatch ? otpMatch[0] : null;
  }
}
