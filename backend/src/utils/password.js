import bcryptjs from 'bcryptjs';

// Promisified wrappers around bcryptjs callback API
export function hashPassword(password, saltRounds = 10) {
  return new Promise((resolve, reject) => {
    bcryptjs.hash(password, saltRounds, (err, hash) => {
      if (err) return reject(err);
      resolve(hash);
    });
  });
}

export function comparePassword(password, hash) {
  return new Promise((resolve, reject) => {
    bcryptjs.compare(password, hash, (err, same) => {
      if (err) return reject(err);
      resolve(same);
    });
  });
}
