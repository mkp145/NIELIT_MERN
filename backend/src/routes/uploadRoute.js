const upload = require("../middlewares/config/upload");
const {uploadProfile} = require("../controllers/uploadController");

router.post(
    "/upload-profile/:id",
    upload.single("image"),
    uploadProfile
);
