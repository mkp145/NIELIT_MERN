const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("./cloudinary");

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "NIELIT_ERP/ProfilePhotos",
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
        public_id: (req, file) => {
            return Date.now() + "-" + file.originalname;
        }
    }
});

module.exports = multer({
    storage
});