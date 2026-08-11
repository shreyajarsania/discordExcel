const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("expense")
    .setDescription("Log an expense")
    .addNumberOption((option) =>
      option
        .setName("amount")
        .setDescription("Amount spent (positive number)")
        .setRequired(true)
        .setMinValue(0.01),
    )
    .addStringOption((option) =>
      option
        .setName("description")
        .setDescription("What did you spend on?")
        .setRequired(true)
        .setMaxLength(100),
    )
    .addStringOption((option) =>
      option
        .setName("category")
        .setDescription(
          "Expense category (optional - will auto-categorize if not provided)",
        )
        .setRequired(false),
    ),
  async execute(interaction) {
    await interaction.reply("Entry added to the list!");
  },
};

new SlashCommandBuilder()
  .setName("expense")
  .setDescription("Log an expense")
  .addNumberOption((option) =>
    option
      .setName("amount")
      .setDescription("Amount spent (positive number)")
      .setRequired(true)
      .setMinValue(0.01),
  )
  .addStringOption((option) =>
    option
      .setName("description")
      .setDescription("What did you spend on?")
      .setRequired(true)
      .setMaxLength(100),
  )
  .addStringOption((option) =>
    option
      .setName("category")
      .setDescription(
        "Expense category (optional - will auto-categorize if not provided)",
      )
      .setRequired(false),
  );
