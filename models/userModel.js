const bcrypt = require('bcrypt');

const users = [];

// Seed the mock database
const seedUsers = async () => {
  const adminPassword = await bcrypt.hash('admin123', 10);
  const premiumPassword = await bcrypt.hash('premium123', 10);
  const freePassword = await bcrypt.hash('free123', 10);

  users.push({
    id: '1',
    email: 'admin@ai-genius.com',
    password: adminPassword,
    role: 'Admin'
  });

  users.push({
    id: '2',
    email: 'premium@ai-genius.com',
    password: premiumPassword,
    role: 'Premium_User'
  });

  users.push({
    id: '3',
    email: 'free@ai-genius.com',
    password: freePassword,
    role: 'Free_User'
  });
  
  console.log('Mock database seeded with initial users.');
};

// Immediately execute the seed function
seedUsers();

const findUserByEmail = (email) => {
  return users.find(u => u.email === email);
};

const findUserById = (id) => {
  return users.find(u => u.id === id);
};

module.exports = {
  findUserByEmail,
  findUserById
};
