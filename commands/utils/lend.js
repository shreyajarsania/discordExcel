const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("lend")
    .setDescription("Record money you lent to someone")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("Who did you lend money to?")
        .setRequired(true),
    )
    .addNumberOption((option) =>
      option
        .setName("amount")
        .setDescription("Amount lent")
        .setRequired(true)
        .setMinValue(0.01),
    )
    .addStringOption((option) =>
      option
        .setName("reason")
        .setDescription("Reason for lending (optional)")
        .setRequired(false)
        .setMaxLength(100),
    ),
  async execute(interaction) {
    await interaction.reply("Lend entry added to the list!");
  },
};
