// Dados iniciais do treino
let userData = {
    name: "Mayara Kolicheski Lages",
    age: 19,
    gender: "Feminino",
    height: 1.67,
    weight: 58,
    imcGoal: 23,
    trainer: "Marcelo B Lages"
};

let workouts = {
    mondayThursday: [
        { name: "Agachamento no Smith", reps: "10-12", sets: 4, weight: 0, image: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/12/agachamento-smith.gif" },
        { name: "Abdutora no crossover (tornozeleira)", reps: "12", sets: 3, weight: 10, image: "https://karoldeliberato.com.br/wp-content/uploads/2023/04/image152.gif" },
        { name: "Afundo alternado com halteres ou smith", reps: "12", sets: 3, weight: 2, image: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/12/agachamento-afundo-no-smith-machine.gif" },
        { name: "Flexão de joelhos no crossover (tornozeleira)", reps: "12-15", sets: 3, weight: 10, image: "https://i.ytimg.com/vi/MxoorxJb5Ik/oardefault.jpg?sqp=-oaymwEYCJUDENAFSFqQAgHyq4qpAwcIARUAAIhC&rs=AOn4CLAQjzSuNGUGI6ix9pzFbruqUICW4Q" },
        { name: "Levantamento terra com halteres ou smith", reps: "10-12", sets: 3, weight: 0, image: "https://treinototal.com.br/wp-content/uploads/2025/06/levantamento-terra.gif" },
        { name: "Elevação de Quadril no Smith", reps: "12-15", sets: 4, weight: 0, image: "https://fitnessprogramer.com/wp-content/uploads/2022/09/Smith-Machine-Hip-Thrust.gif" },
        { name: "Adução no crossover", reps: "12-15", sets: 4, weight: 0, image: "https://www.mundoboaforma.com.br/wp-content/uploads/2021/04/pernas-aducao-de-pernas-na-maquina-com-cabo.gif" }
    ],

    tuesdayFriday: [
        { name: "Puxada alta no crossover", reps: "12-15", sets: 3, weight: 15, image: "https://treinototal.com.br/wp-content/uploads/2025/06/puxada-alta-na-polia-pegada-pronada.gif" },
        { name: "Tríceps corda no crossover", reps: "10-12", sets: 4, weight: 0, image: "https://media.tenor.com/mbebKudZjxYAAAAM/tr%C3%ADceps-pulley.gif" },
        { name: "Desenvolvimento com halteres", reps: "12-15", sets: 3, weight: 1, image: "" },
        { name: "Remada curvada halter ou polia", reps: "12-15", sets: 3, weight: 10, image: "https://i.makeagif.com/media/11-14-2023/UemMI2.gif" },
        { name: "Rosca direta com barra no crossover", reps: "12-15", sets: 3, weight: 10, image: "https://treinomestre.com.br/wp-content/uploads/2025/09/rosca-direta-na-polia-como-fazer-musculos.gif" },
        { name: "Elevação Lateral com Halteres", reps: "20", sets: 3, weight: 0, image: "https://treinototal.com.br/wp-content/uploads/2023/11/elevacao-lateral.gif" }
    ],
    
    wednesdaySaturday: [
        { name: "Agachamento sumô", reps: "12-15", sets: 4, weight: 10, image: "https://www.mundoboaforma.com.br/wp-content/uploads/2021/09/agachamento-sumo-sem-halter.gif" },
        { name: "Avanço smith", reps: "12-15", sets: 4, weight: 3, image: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/12/agachamento-afundo-no-smith-machine.gif" },
        { name: "Extensão de quadril tornozeleira", reps: "12-15", sets: 4, weight: 10, image: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/11/coice-no-cabo.gif" },
        { name: "Abdominal crunch", reps: "máx", sets: 3, weight: 0, image: "https://treinomestre.com.br/wp-content/uploads/2024/10/abdominal-na-polia.gif" },
        { name: "Step up com halter", reps: "12", sets: 3, weight: 2, image: "https://i0.wp.com/meutreinador.com/wp-content/uploads/2023/12/66_Step-up-com-halteres.gif?fit=720%2C720&ssl=1" },
        { name: "Prancha isométrica", reps: "30 seg", sets: 4, weight: 0, image: "https://www.mundoboaforma.com.br/wp-content/uploads/2020/12/prancha-com-elevacao-das-pernas-prancha-aranha.gif" },
        { name: "Panturrilha no smith", reps: "15", sets: 3, weight: 0, image: "https://www.mundoboaforma.com.br/wp-content/uploads/2021/03/Panturrilha-em-pe-no-smith.gif" }
    ]
};