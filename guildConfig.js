const fs = require("node:fs");
const path = require("node:path");

function createGuildConfig(directory, volume) {
  const template = path.join(directory, "guildMessage.json");
  const file = path.join(volume || directory, "guildLinkOverrides.json");
  const read = (name) => JSON.parse(fs.readFileSync(name, "utf8"));
  const save = (links) => {
    fs.writeFileSync(file + ".tmp", JSON.stringify(links, null, 2));
    fs.renameSync(file + ".tmp", file);
  };

  if (volume && !fs.existsSync(file)) {
    const legacy = path.join(volume, "guildMessage.json");
    const defaults = read(template).links;
    const previous = fs.existsSync(legacy) ? read(legacy).links : {};
    // The old file has no edit history. Preserve differing live values.
    const overrides = {};
    for (const key of Object.keys(defaults)) {
      if (previous[key] && previous[key] !== defaults[key]) {
        overrides[key] = previous[key];
      }
    }
    save(overrides);
  }

  const overrides = () => fs.existsSync(file) ? read(file) : {};
  function config() {
    const current = read(template);
    const saved = overrides();
    for (const key of Object.keys(current.links)) {
      if (Object.hasOwn(saved, key)) current.links[key] = saved[key];
    }
    return current;
  }

  function updateLink(key, url) {
    const saved = overrides();
    if (url === read(template).links[key]) delete saved[key];
    else saved[key] = url;
    save(saved);
  }

  return { config, updateLink };
}

module.exports = createGuildConfig;
