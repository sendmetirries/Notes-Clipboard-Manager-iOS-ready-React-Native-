import ClipboardController from "../controllers/ClipboardController";

const mockStore = {
  addEntry: jest.fn(),
  deleteEntry: jest.fn(),
  listEntries: jest.fn(() => [{ id: "clip-1", text: "copy" }]),
};

test("ClipboardController adds and deletes entries", () => {
  const controller = new ClipboardController(mockStore);
  controller.addEntry({ text: "copied text" });
  expect(mockStore.addEntry).toHaveBeenCalled();
  controller.deleteEntry("clip-1");
  expect(mockStore.deleteEntry).toHaveBeenCalledWith("clip-1");
});