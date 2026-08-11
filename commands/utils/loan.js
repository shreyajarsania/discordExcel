const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("loan")
    .setDescription("Record money you borrowed from someone")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("Who did you borrow money from?")
        .setRequired(true),
    )
    .addNumberOption((option) =>
      option
        .setName("amount")
        .setDescription("Amount borrowed")
        .setRequired(true)
        .setMinValue(0.01),
    )
    .addStringOption((option) =>
      option
        .setName("reason")
        .setDescription("Reason for borrowing (optional)")
        .setRequired(false)
        .setMaxLength(100),
    ),
  async execute(interaction) {
    await interaction.reply("Loan entry added to the list!");
  },
};
