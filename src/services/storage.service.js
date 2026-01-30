const ImageKit = require("imagekit");
require("dotenv").config(); // VERY IMPORTANT

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(file, fileName) {
  try {
    const result = await imagekit.upload({
      file: file,       // should be req.file.buffer
      fileName: fileName,
    });

    return result;

  } catch (error) {
    console.error("ImageKit upload error:", error);
    throw error;
  }
}

module.exports = {
  uploadFile
};
