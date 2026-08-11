const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("income")
    .setDescription("Log income")
    .addNumberOption((option) =>
      option
        .setName("amount")
        .setDescription("Income amount")
        .setRequired(true)
        .setMinValue(0.01),
    )
    .addStringOption((option) =>
      option
        .setName("description")
        .setDescription("Source of income")
        .setRequired(true)
        .setMaxLength(100),
    ),
  async execute(interaction) {
    await interaction.reply("Entry added to the list!");
  },
};
