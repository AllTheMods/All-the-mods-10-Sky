// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10: To the Sky.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes((allthemods) => {
  // Ethereal Glass accepted any glass, including Tinted Glass, so it always beat the Dark Ineffable Glass recipe
  allthemods.replaceInput(
    { id: "excessive_utilities:ethereal_glass" },
    "#c:glass_blocks",
    Ingredient.of("#c:glass_blocks").except("#c:glass_blocks/tinted")
  )
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10: To the Sky.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
