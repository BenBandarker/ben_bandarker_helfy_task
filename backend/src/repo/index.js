const impl = process.env.REPO === 'prisma'
  ? require('./items.repo.prisma')
  : require('./items.repo.memory');
module.exports = impl;
