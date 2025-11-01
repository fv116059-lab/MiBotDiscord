const Discord = require("discord.js");
const client = new Discord.Client();

const prefix = "?"; // Puedes cambiar el prefijo aquí

client.on("ready", () => {
  console.log(`? Bot iniciado como ${client.user.tag}`);
});

client.on("message", async message => {
  if (message.author.bot) return;
  if (!message.content.startsWith(prefix)) return;

  const args = message.content.slice(prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  // Comando simple de prueba
  if (command === "ping") {
    message.channel.send("?? Pong!");
  }

  // Comando ?pass
  if (command === "pass") {
    let user = message.mentions.members.first();
    if (!user) return message.reply("Debes mencionar a alguien.");

    // Roles que quieres dar y quitar
    let addRoles = ["aemond", "Trial Member", "Pic Perms"];
    let removeRoles = ["Guest", "Awaiting Test"];

    addRoles.forEach(r => {
      let role = message.guild.roles.cache.find(x => x.name === r);
      if (role) user.roles.add(role).catch(console.error);
    });

    removeRoles.forEach(r => {
      let role = message.guild.roles.cache.find(x => x.name === r);
      if (role) user.roles.remove(role).catch(console.error);
    });

    message.channel.send(`? ¡Felicidades ${user}! Roles actualizados.`);
  }
});

client.login(process.env.TOKEN);
