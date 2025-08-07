module.exports = {
  development: {
    dialect: 'sqlite',
    storage: `${process.cwd()}${process.env.DB_STORAGE_PATH}/${process.env.DB_NAME}`,
  },
  test: {
    dialect: 'sqlite',
    storage: `${process.cwd()}${process.env.DB_STORAGE_PATH}/${process.env.DB_NAME}`,
  },
  production: {
    dialect: 'sqlite',
    storage: `${process.cwd()}${process.env.DB_STORAGE_PATH}/${process.env.DB_NAME}`,
  }
};
