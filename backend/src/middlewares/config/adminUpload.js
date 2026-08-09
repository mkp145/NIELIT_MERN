const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const {
    CloudinaryStorage
} = require("multer-storage-cloudinary");

// =====================================================
// CLOUDINARY STORAGE
// =====================================================

const storage = new CloudinaryStorage({

    cloudinary,

    params: {

        folder: "nielit-erp/admins",

        allowed_formats: [
            "jpg",
            "jpeg",
            "png",
            "webp"
        ]

    }

});

// =====================================================
// MULTER
// =====================================================

const uploadAdminProfile = multer({

    storage,

    limits: {

        fileSize: 2 * 1024 * 1024

    }

});

// =====================================================
// EXPORT
// =====================================================

module.exports = uploadAdminProfile;