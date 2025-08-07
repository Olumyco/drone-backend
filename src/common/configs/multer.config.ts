import { diskStorage } from 'multer';

export const multerConfig = {
  storage: diskStorage({
    destination: `${process.cwd()}${process.env.IMAGE_STORAGE_PATH}`,
    filename: function (req, file, cb) {
      const imgName = file.originalname.split(/\.[a-zA-Z]+$/)[0].replace(/[\s\?,]/g, '-');
      const imgExt = file.originalname.match(/\.[a-zA-Z]+$/)[0];
      const uid = Math.random().toString(18).slice(2, 6);
      cb(null, `${imgName}--${uid}${imgExt}`);
    }
  }),
  limits: {
    fileSize: 4 * 1024 * 1024
  }
};

