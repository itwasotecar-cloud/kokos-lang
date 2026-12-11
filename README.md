## ⚠️ Disclaimer
This is an independent, unofficial fan-made project. **Kokos Programming Language (KPL)** is NOT an official Minecraft product, and is NOT approved by, associated with, or endorsed by **Mojang Studios** or **Microsoft Corporation**. All trademarks belong to their respective owners.
# 🥥 Kokos Programming Language (KPL)

**Kokos** is a clean, fun, and strict programming language designed for learning, game scripting, and **Minecraft Java Edition** automation.

## ✨ Features
- **Minecraft Integration (`kokos.mc.*`):** Compile `.kokos` scripts directly into auto-running Minecraft datapacks (`.mcfunction`) with custom gravity, mob roles, chaotic effects, and global chat broadcasts.
- *Variables Type System:** `number`, `string`, `boolean`, `path`, `list`, `object` (`.obj` 3D model validation), `property`, `event`, `empty`, `normal`.
- **Math Mode:** Explicit `matematika in kokos` or `maths in kokos` header for calculations.
- **Lua-style Blocks:** Functions (`kokos.function ... kokoskok`), loops (`kokos.loop N times ... kokoskok`), and conditions (`if ... then ... kokoskok`).
- **Live Linter:** Real-time error checking and custom file icon in Visual Studio Code.

## ⛏️ Minecraft Example (`chaos.kokos`)
```kokos
maths in kokos

kokos moonGravity = 0.16
kokos.type = number

kokos.function startChaos()
    kokos.mc.gravity(moonGravity)
    kokos.mc.say("@e[type=villager]", "HELLO FROM KOKOS!")
    kokos.mc.role("@e[type=pig]", "Napoleon")
    kokos.mc.twinSlop("@e[type=!player]")
    kokos.print(`Chaos activated! Gravity: #{moonGravity}`)
kokoskok

startChaos()
```

## 💻 General Scripting Example (`test.kokos`)
```kokos
// Weapon settings example
maths in kokos

kokos GUN_FIRERATE = 8
kokos.type = property

kokos.function startGame(player)
    kokos.loop 3 times
        kokos.print(`Welcome, #{player}! Fire rate: #{GUN_FIRERATE}`)
    kokoskok
kokoskok

startGame("Robinson")
```

## 🛠️ How to Install & Run
1. **VS Code Extension:** Download `package.json`, `extension.js`, `kokos.tmLanguage.json`, and `Official_Kokos_logo.png` into `.vscode/extensions/kokos.kokos-lang-1.0.0` and reload VS Code.
2. **Compiler (`kokos.js`):** Run `node kokos.js yourfile.kokos` using Node.js to execute your code or generate a ready-to-use Minecraft datapack.
3. Official Kokos Programming Language Extension Coming Soon!
