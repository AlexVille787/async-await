import read from "./helpers/read";
import json from "./helpers/json";

export default class GameSavingLoader {
  static async load() {
    try {
      const data = await read();
      const saving = await json(data);
      return saving;
    } catch {
      throw new Error("Error");
    }
  }
}
