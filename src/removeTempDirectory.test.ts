import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { removeTempDirectory } from "./utils";

describe("removeTempDirectory", () => {
  test("removes the directory and the archive in it", async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "s3-cache-"));
    fs.writeFileSync(path.join(dir, "cache.tzst"), "archive");

    await removeTempDirectory(dir);

    expect(fs.existsSync(dir)).toBe(false);
  });

  test("does not throw when the directory is absent", async () => {
    const dir = path.join(os.tmpdir(), "s3-cache-absent-" + process.pid);

    await expect(removeTempDirectory(dir)).resolves.toBeUndefined();
  });
});
