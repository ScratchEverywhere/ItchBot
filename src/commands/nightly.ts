import { defineCommand } from "../command.ts";
import { config } from "../config.ts";
import { createLookup } from "../lookup.ts";

const base = `https://nightly.link/${config.githubRepo}/workflows/nightly`;
const branch = "main";

const link = (label: string, artifact: string) =>
  `[${label}](${base}/${branch}/${encodeURIComponent(artifact)}.zip)`;

const build = (platform: string, artifact: string) => ({
  title: `${platform} Nightly Build`,
  body: link(`Download the latest ${platform} nightly`, artifact),
});

const multi = (platform: string, links: [string, string][]) => ({
  title: `${platform} Nightly Builds`,
  body: `Download the latest ${platform} nightly:\n${
    links.map(([label, artifact]) => `- ${link(label, artifact)}`).join("\n")
  }`,
});

const platforms = createLookup({
  "3ds": build("3DS", "Scratch Everywhere! 3DS Nightly"),
  nds: {
    ...build("DS", "Scratch Everywhere! DS Nightly"),
    aliases: ["ds"],
  },
  wiiu: build("Wii U", "Scratch Everywhere! Wii U Nightly"),
  wii: build("Wii", "Scratch Everywhere! Wii Nightly"),
  gamecube: {
    ...build("GameCube", "Scratch Everywhere! GameCube Nightly"),
    aliases: ["gc"],
  },
  switch: {
    ...build("Switch", "Scratch Everywhere! Switch Nightly"),
    aliases: ["nx"],
  },
  vita: build("Vita", "Scratch Everywhere! Vita Nightly"),
  psp: build("PSP", "Scratch Everywhere! PSP Nightly"),
  ps4: build("PS4", "Scratch Everywhere! PS4 Nightly"),
  xbox: build("Original Xbox", "Scratch Everywhere! Original Xbox Nightly"),
  xbox360: {
    ...build("Xbox 360", "Scratch Everywhere! Xbox 360 Nightly"),
    aliases: ["360"],
  },
  ubuntutouch: {
    ...multi("Ubuntu Touch", [
      ["24.04 (arm64)", "Scratch Everywhere! Ubuntu Touch 24.04 Nightly"],
      ["16.04 (armhf)", "Scratch Everywhere! Ubuntu Touch 16.04 Nightly"],
    ]),
    aliases: ["ut", "ubuntu-touch"],
  },
  webos: build("webOS", "Scratch Everywhere! webOS Nightly"),
  libretro: {
    ...build("Libretro", "Scratch Everywhere! Libretro Nightly"),
    aliases: ["retroarch"],
  },
  linux: build("Linux", "Scratch Everywhere! Linux Nightly"),
  windows: build("Windows", "Scratch Everywhere! Windows Nightly"),
  macos: {
    ...multi("macOS", [
      ["Installer (.dmg)", "Scratch Everywhere! macOS Installer Nightly"],
      ["App bundle (Universal)", "Scratch Everywhere! macOS Universal Nightly"],
    ]),
    aliases: ["mac"],
  },
});

export default defineCommand({
  description: "Links to the latest nightly build for a platform.",
  args: [{
    name: "platform",
    description: "Platform to download",
    autocomplete: platforms.choices,
  }],
  run: ({ platform }) => {
    const { title, body } = platforms.resolve(platform);
    return {
      title,
      description:
        `${body}\n\nNightly builds come straight from \`${branch}\` and may be unstable.`,
    };
  },
});
