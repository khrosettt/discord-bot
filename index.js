require("dotenv").config();

const {
Client,
GatewayIntentBits,
PermissionsBitField,
SlashCommandBuilder,
REST,
Routes
} = require("discord.js");

const client = new Client({

intents: [
GatewayIntentBits.Guilds
]

});

client.once(
"ready",

async () => {

console.log(
`Bot conectado: ${client.user.tag}`
);

try {

const commands = [

new SlashCommandBuilder()

.setName("limpar")

.setDescription(
"Apaga mensagens do chat"
)

.addIntegerOption(

option =>

option

.setName("count")

.setDescription(
"A quantidade de mensagens que serão limpas"
)

.setRequired(true)

)

.toJSON()

];

const rest =
new REST({
version:"10"
})
.setToken(
process.env.TOKEN
);

await rest.put(

Routes.applicationCommands(
client.user.id
),

{
body: commands
}

);

console.log(
"Comando /limpar registrado."
);

}

catch (
erro
) {

console.log(
erro
);

}

}

);

client.on(

"interactionCreate",

async interaction => {

if (
!interaction.isChatInputCommand()
)
return;

if (
interaction.commandName
!== "limpar"
)
return;

if (

!interaction.memberPermissions.has(

PermissionsBitField.Flags.ManageMessages

)

) {

return interaction.reply({

content:

" Você não possui permissão para usar este comando.",

ephemeral:true

});

}

const quantidade =

interaction.options.getInteger(
"count"
);

if (

quantidade < 1

||

quantidade > 100

) {

return interaction.reply({

content:

"Não e possível apagar mais de 100 mensagens passadas, porfavor tente novamente.",

ephemeral:true

});

}

try {

await interaction.channel.bulkDelete(

quantidade,

true

);

await interaction.reply({

content:

`| Chat teve ${quantidade} mensagens deletadas por ${interaction.user}!`,
ephemeral:true

});
content:

`| 
}

catch {

interaction.reply({

content:

"❌ Não consegui apagar essas mensagens.",

ephemeral:true

});

}

}

);

client.login(
process.env.TOKEN
);
