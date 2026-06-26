import fs from "fs";
import path from "path";

class LogHelper {
  constructor() {
    this.filePath = process.env.LOG_FILE_PATH || "./logs/";
    this.fileName = process.env.LOG_FILE_NAME || "archivo.log";
    this.logToFileEnabled = String(process.env.LOG_TO_FILE_ENABLED || "false").toLowerCase() === "true";
    this.logToConsoleEnabled = String(process.env.LOG_TO_CONSOLE_ENABLED || "true").toLowerCase() === "true";
  }

  logError = (errorObject) => {
    const timestamp = new Date().toISOString();
    const message = errorObject?.message || String(errorObject) || "Error desconocido";
    const errorName = errorObject?.name ? `${errorObject.name} - ` : "";
    const stack = errorObject?.stack || "Sin stack trace disponible.";
    const logText = `${timestamp}: error - ${errorName}${message}\n\nStack Trace:\n${stack}\n\n`;

    if (this.logToConsoleEnabled) {
      console.error(logText);
    }

    if (this.logToFileEnabled) {
      try {
        const folderPath = path.resolve(this.filePath);
        fs.mkdirSync(folderPath, { recursive: true });
        const filePath = path.join(folderPath, this.fileName);
        fs.appendFileSync(filePath, logText, "utf8");
      } catch (writeError) {
        if (this.logToConsoleEnabled) {
          console.error(`LogHelper no pudo escribir el archivo de log: ${writeError.message}`);
        }
      }
    }
  };
}

export default new LogHelper();
