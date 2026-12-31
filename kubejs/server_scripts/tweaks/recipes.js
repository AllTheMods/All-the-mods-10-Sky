// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes((allthemods) => {
  allthemods.replaceInput({ mod: "railcraft" }, "railcraft:steel_shovel", "mekanismtools:steel_shovel")

  // Concrete from Concrete Powder using Water Buckets
  const colors = [
    "white",
    "yellow",
    "orange",
    "red",
    "pink",
    "magenta",
    "purple",
    "light_blue",
    "cyan",
    "blue",
    "lime",
    "green",
    "brown",
    "light_gray",
    "gray",
    "black"
  ]

  colors.forEach((color) => {
    allthemods.shaped(Item.of(`minecraft:${color}_concrete`, 8), ["CCC", "CBC", "CCC"], {
      C: `minecraft:${color}_concrete_powder`,
      B: "minecraft:water_bucket"
    })
  })

  allthemods.shapeless(Item.of('minecraft:potion[potion_contents={potion:"minecraft:water"}]', 1), [
    "minecraft:glass_bottle",
    "mysticalagriculture:water_essence"
  ])

  allthemods.shapeless("minecraft:yellow_dye", ["minecraft:bone_meal", "alltheores:sulfur"])

  allthemods.shapeless(Item.of("minecraft:honey_block"), ["9x mysticalagriculture:honey_essence"])

  allthemods
    .shaped(Item.of("herbsandharvest:dinner_plate", 4), ["Q Q", " S ", "Q Q"], {
      Q: "#c:gems/quartz",
      S: "minecraft:quartz_slab"
    })
    .id("herbsandharvest:dinner_plate")

  // Bread slices are in #c:foods/bread, so the original recipe let slices craft into more slices
  allthemods.shapeless(Item.of("herbsandharvest:bread_slice", 8), ["minecraft:bread"]).id("herbsandharvest:bread_slice")

  // Herbs and Harvest salt is only tagged c:items/salt, accept any salt in its recipes
  allthemods.replaceInput({ mod: "herbsandharvest" }, "herbsandharvest:salt", "#c:dusts/salt")

  // Utilitarian redying uses #minecraft:candles, which includes Occultism large candles and turns them into normal candles
  allthemods.remove({ id: /^utilitarian:utility\/redying\/.*_candle$/ })

  allthemods.remove({ id: "minecraft:netherite_upgrade_smithing_template" })
  allthemods
    .shaped(Item.of("minecraft:netherite_upgrade_smithing_template"), ["DTD", "DND", "DDD"], {
      D: "#c:gems/diamond",
      N: "#c:ingots/netherite",
      T: "apotheosis:diamond_upgrade_smithing_template"
    })
    .id("allthemods:netherite_upgrade_smithing_template_craft")

  allthemods.remove("bibliocraft:tape_reel")
  allthemods.shaped(Item.of("bibliocraft:tape_reel"), ["SSS", "NYN", "SSS"], {
    S: "#c:strings",
    N: "#c:nuggets/iron",
    Y: "#c:dyes/yellow"
  })

  allthemods.remove("rechiseled:chisel")
  allthemods.shaped(Item.of("rechiseled:chisel"), ["  S", " W "], {
    S: "#c:ingots/steel",
    W: "#c:rods/wooden"
  })

  allthemods.smelting(Item.of("mysticalagriculture:soulstone"), Item.of("mysticalagriculture:soulium_dust"), 0.1)

  allthemods.shaped(Item.of("minecraft:heart_of_the_sea"), ["IDS", "DND", "SDI"], {
    I: "minecraft:ink_sac",
    D: "justdirethings:celestigem",
    S: "minecraft:prismarine_shard",
    N: "minecraft:nautilus_shell"
  })

  allthemods.shaped(Item.of("allthemodium:allthemodium_upgrade_smithing_template"), ["ITI", "IBI", "III"], {
    I: "#c:ingots/netherite",
    T: "minecraft:netherite_upgrade_smithing_template",
    B: "#c:storage_blocks/allthemodium"
  })

  allthemods.shaped(Item.of("allthemodium:vibranium_upgrade_smithing_template"), ["ITI", "IBI", "III"], {
    I: "#c:ingots/allthemodium",
    T: "allthemodium:allthemodium_upgrade_smithing_template",
    B: "#c:storage_blocks/vibranium"
  })

  allthemods.shaped(Item.of("allthemodium:unobtainium_upgrade_smithing_template"), ["ITI", "IBI", "III"], {
    I: "#c:ingots/vibranium",
    T: "allthemodium:vibranium_upgrade_smithing_template",
    B: "#c:storage_blocks/unobtainium"
  })

  allthemods.remove({ id: "minecraft:book" })
  allthemods.shapeless(Item.of("minecraft:book"), ["3x #c:paper", "#c:leathers"]).id("minecraft:book")

  allthemods.remove({ id: "handcrafted:wood_plate" })
  allthemods.shaped(Item.of("handcrafted:wood_plate"), ["SSS", " S "], {
    S: "#minecraft:wooden_slabs"
  })

  allthemods.remove({ id: "handcrafted:hammer" })
  allthemods.shaped(Item.of("handcrafted:hammer"), [" IS", " SI", "S  "], {
    S: "#c:rods/wooden",
    I: "#c:ingots/iron"
  })

  allthemods.remove({ id: "mcwwindows:bamboo_shutter" })
  allthemods.shaped(Item.of("mcwwindows:bamboo_shutter"), ["BB", "BB", "BB"], {
    B: "minecraft:bamboo"
  })

  allthemods.remove({ id: "mysticalagriculture:watering_can" })
  allthemods.remove({ id: "mysticalagriculture:diamond_scythe" })
  // Same shape as the Excessive Utilities Watering Can, which always won
  allthemods.remove({ id: "pickletweaks:watering_can" })

  // Was 1 crystal -> 8 redstone from 4 redstone + an ender shard, an infinite redstone loop
  allthemods
    .shapeless(Item.of("minecraft:redstone", 4), ["excessive_utilities:resonating_redstone_crystal"])
    .id("excessive_utilities:redstone_from_resonating_redstone_crystal")

  allthemods.shapeless(Item.of("4x minecraft:quartz"), ["#c:storage_blocks/quartz"])

  allthemods.shapeless(Item.of("9x minecraft:nether_wart"), ["minecraft:nether_wart_block"])
  // Flashpine
  allthemods
    .custom({
      type: "ars_nouveau:enchanting_apparatus",
      keepNbtOfReagent: false,
      pedestalItems: [Ingredient.of("ars_nouveau:air_essence").toJson()],
      reagent: [Ingredient.of("ars_nouveau:magebloom_crop").toJson()],
      result: {
        count: 1,
        id: "ars_elemental:flashpine_pod"
      },
      sourceCost: 10000
    })
    .id("ars_elemental:ars_elemental/flashpine_pod")

  allthemods.shapeless(Item.of("4x minecraft:lapis_lazuli"), ["supplementaries:lapis_bricks"])

  allthemods.shapeless(Item.of("4x minecraft:amethyst_shard"), ["#c:storage_blocks/amethyst"])
  allthemods.remove({ id: /geore:.*tungsten_shard.*/ })
  allthemods.remove({ id: /geore:.*monazite_shard.*/ })

  allthemods
    .custom({
      type: "immersiveengineering:crusher",
      energy: 800,
      input: {
        item: "geore:coal_shard"
      },
      result: {
        item: "mekanism:dust_coal",
        count: 1
      },
      secondaries: []
    })
    .id("allthemods:immersiveengineering/crusher/coal_dust_from_shard")

  allthemods
    .custom({
      type: "modern_industrialization:macerator",
      eu: 2,
      duration: 100,
      item_inputs: {
        item: "geore:coal_shard",
        amount: 1
      },
      item_outputs: {
        item: "modern_industrialization:coal_dust",
        amount: 1
      }
    })
    .id("allthemods:modern_industrialization/macerator/coal_dust_from_shard")

  allthemods
    .custom({
      type: "industrialforegoing:crusher",
      input: {
        item: "geore:coal_shard"
      },
      output: {
        item: "mekanism:dust_coal",
        count: 1
      }
    })
    .id("allthemods:industrialforegoing/crusher/coal_dust_from_shard")

  allthemods.replaceInput({ input: "minecraft:coal" }, "minecraft:coal", "#c:coal")

  allthemods.remove({ id: "extendedae:cobblestone_cell" })
  allthemods.shaped("extendedae:infinity_cobblestone_cell", ["GLG", "WCW", "DDD"], {
    G: "ae2:quartz_glass",
    L: "minecraft:lava_bucket",
    W: "minecraft:water_bucket",
    C: "megacells:cell_component_256m",
    D: "minecraft:diamond"
  })

  //Charcoal and Coal
  allthemods.remove({ id: "minecraft:coal_block" })
  allthemods
    .shaped("minecraft:coal_block", ["AAA", "AAA", "AAA"], {
      A: "minecraft:coal"
    })
    .id("minecraft:coal_block")
  allthemods
    .shaped("minecraft:coal_block", ["AAA", "ABA", "AAA"], {
      A: "#minecraft:coals",
      B: "minecraft:coal"
    })
    .id("allthemods:coal_block")

  // Glass trapdoor recipe fix
  allthemods.remove({ id: "connectedglass:tinted_borderless_glass1" })
  allthemods
    .shaped("8x connectedglass:tinted_borderless_glass", ["AAA", "A A", "AAA"], {
      A: "minecraft:tinted_glass"
    })
    .id("allthemods:tinted_borderless_glass")

  allthemods.remove({ id: "connectedglass:borderless_glass1" })
  allthemods
    .shaped("8x connectedglass:borderless_glass", ["AAA", "A A", "AAA"], {
      A: "minecraft:glass"
    })
    .id("allthemods:borderless_glass")

  function borderlessColoredGlass(color) {
    allthemods.remove({ id: `connectedglass:borderless_glass_${color}1` })
    allthemods
      .shaped(`8x connectedglass:borderless_glass_${color}`, ["AAA", "A A", "AAA"], {
        A: `minecraft:${color}_stained_glass`
      })
      .id(`kjs/allthemods/borderless_glass_${color}`)
  }

  colors.forEach((color) => {
    borderlessColoredGlass(color)
  })
  // Uru Metal Bee Recipe. If desired, move over to its own file in server_scripts/mods. I didn't feel like doing so for a one off recipe for the mod.
  allthemods
    .custom({
      "neoforge:conditions": [
        {
          type: "productivelib:lazy",
          value: {
            type: "productivebees:bee_exists",
            bee: "productivebees:uru_metal"
          }
        },
        {
          type: "productivelib:lazy",
          value: {
            type: "productivebees:bee_exists",
            bee: "productivebees:unobtainium"
          }
        }
      ],
      type: "productivemetalworks:item_casting",
      cast: {
        type: "productivebees:component",
        components: {
          "minecraft:entity_data": {
            type: "productivebees:unobtainium",
            id: "productivebees:configurable_bee"
          }
        },
        items: "productivebees:spawn_egg_configurable_bee"
      },
      consume_cast: true,
      fluid: {
        amount: 800,
        tag: "c:molten_uru_metal"
      },
      result: {
        components: {
          "minecraft:entity_data": {
            type: "productivebees:uru_metal",
            id: "productivebees:configurable_bee"
          }
        },
        count: 1,
        id: "productivebees:spawn_egg_configurable_bee"
      }
    })
    .id("sgearmetalworks:casting/uru/bee_spawn_egg_from_bee")
  // Example Firework Star recipe to help people in JEI (as it's not shown there)
  allthemods
    .shapeless(Item.of('minecraft:firework_star[firework_explosion={colors:[I;15790320],shape:"small_ball"}]'), [
      "minecraft:gunpowder",
      "minecraft:white_dye"
    ])
    .id("allthemods:example_firework_star")

  for (let i = 1; i < 10; ++i) {
    allthemods
      .smelting(`allthecompressed:glass_${i}x`, `allthecompressed:sand_${i}x`)
      .cookingTime(200 * 9 * i)
      .id(`allthemods:smelting/sand_${i}x_to_glass_${i}x`)
  }
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
