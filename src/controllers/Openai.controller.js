import { processImage } from "../service/Openai.services.js";
import { getImageSize } from "../service/imageSize.js"
export const uploadImage = async (req, res) => {
  try {

    const img = req.file.path
    const dimensions = await getImageSize(img);


    const paths = await processImage(dimensions);

    console.log(paths)
    res.json(paths);
  } catch (error) {
    res.status(500).json({ error: "Error procesando la imagen" });
  }
};
