import { AppDataSource } from "./config/database";
import app from "./app";

const PORT = parseInt(process.env.PORT || "3000", 10);

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Base de datos conectada correctamente");

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Error al conectar la base de datos:", error);
    process.exit(1);
  });
