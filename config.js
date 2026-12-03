require('dotenv').config();

const config = {
  prefix: '!',
  embedColor: 0x5865f2,
  footer: 'Developed by UnknownzOp',
  activity: 'stock',
  ownerIds: ['1092773378101882951'],
  dmResults: true,
  deleteCommandMessages: false,
  ephemeralReplies: true,
  autoRegisterSlashCommands: true,
  httpPort: 3000
};

module.exports = {
  ...config,
  token: MTU3MjY4MjI1NzA3MDY4NjM3OQ.GFBo1Q.cCo0RlKUadtzSCB5KFXMZvcTkNA7oqW6mEaRKs,
  clientId: 1572682257070686379,
  guildId: 1577611677401219122,
  genChannelId: process.env.GEN_CHANNEL_ID
};
