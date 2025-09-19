import { getImageSize } from "../service/prueba.js"

export const Saveimage = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No se subió ninguna imagen' });
  }

  try {
    const img = req.file.path
    const dimensions = await getImageSize(img);
    console.log (dimensions)
    res.json(dimensions);
    // res.json(img);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


