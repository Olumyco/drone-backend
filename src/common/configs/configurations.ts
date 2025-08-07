export default () => ({
    port: +process.env.PORT,
    dbStoragePath: process.env.DB_STORAGE_PATH,
    dbName: process.env.DB_NAME,
    imageStoragePath: process.env.IMAGE_STORAGE_PATH
});