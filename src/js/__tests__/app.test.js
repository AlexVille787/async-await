import GameSavingLoader from "../app";
import read from "../helpers/read";
import json from "../helpers/json";

jest.mock("../helpers/read", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("../helpers/json", () => ({
  __esModule: true,
  default: jest.fn(),
}));

describe("GameSavingLoader", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  test("load should return parsed data", async () => {
    const mockBuffer = new ArrayBuffer(10);
    // eslint-disable-next-line operator-linebreak
    const mockData =
      // eslint-disable-next-line quotes
      '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';

    read.mockResolvedValue(mockBuffer);
    json.mockResolvedValue(mockData);

    const result = await GameSavingLoader.load();

    expect(result).toBe(mockData);
  });
  test("load should throw error when read fails", async () => {
    const mockError = new Error("Read failed");
    read.mockRejectedValue(mockError);

    await expect(GameSavingLoader.load()).rejects.toThrow("Error");
    expect(read).toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });

  test("load should throw error when json fails", async () => {
    const mockBuffer = new ArrayBuffer(10);
    const mockError = new Error("JSON parsing failed");

    read.mockResolvedValue(mockBuffer);
    json.mockRejectedValue(mockError);

    await expect(GameSavingLoader.load()).rejects.toThrow("Error");
    expect(read).toHaveBeenCalled();
    expect(json).toHaveBeenCalledWith(mockBuffer);
  });
});
