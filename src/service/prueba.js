import sharp from "sharp";
import fs from "fs";

export const getImageSize = async (filePath) => {
  try {
    
    console.log(filePath)

    const object = {
     "newimg": "http://localhost:3000/downloads/input/imagen-2025-09-01T20-01-35-439Z.png",
     "oldimg": "http://localhost:3000/downloads/output/imagen-2025-09-01T03-54-18-743Z.png"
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