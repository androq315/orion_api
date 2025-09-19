import sharp from "sharp";
import fs from "fs";

export const getImageSize = async (filePath) => {
  try {
    
    const buffer = Buffer.from(filePath, "base64");
    const now = new Date();
    const timestamp = now.toISOString().replace(/[:.]/g, "-");
    const newFilename = `./downloads/input/imagen-${timestamp}.png`;
    fs.renameSync(filePath, newFilename);

    if (!fs.existsSync(newFilename)) {
      throw new Error("El archivo no existe: " + newFilename);
    }

    const metadata = await sharp(newFilename).metadata();
    console.log(metadata.width, metadata.height);
    const dimensiones = (`${metadata.width}x${metadata.height}`);

    const object = {
     "dimensiones": dimensiones,
     "oldimg": newFilename
    }  
    
    return object;
  } catch (err) {
    throw new Error("Error al obtener las dimensiones de la imagen: " + err.message);
  }
};

// const require = createRequire(import.meta.url);
// const sizeOf = require("image-size");
// import path from "path";
// import fs from "fs";


    // fs.unlinkSync(path)
    // const Medida = sizeOf(newFilename)
    // console.log(Medida)
    


        // const oldPath = path.resolve(imagen);
    // console.log(
    //   "📂 Archivos en uploads/:",
    //   fs.readdirSync(path.resolve("downloads/input"))
    // );
    // console.log("📄 Ruta final:", oldPath);
    // console.log("✅ Existe?", fs.existsSync(oldPath));
    // const Medida = sizeOf(oldPath);