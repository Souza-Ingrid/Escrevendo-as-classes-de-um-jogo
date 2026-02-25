class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }

    atacar() {
        let ataque

        switch (this.tipo) {
            case "mago":
                ataque = "magia"
                break

            case "guerreiro":
                ataque = "espada"
                break

            case "monge":
                ataque = "artes marciais"
                break

            case "ninja":
                ataque = "shuriken"
                break

            default:
                ataque = "um ataque desconhecido"
        }

        console.log(`o ${this.tipo} atacou usando ${ataque}`)
    }
}

// Criando heróis para testar
let heroi1 = new Heroi("Draven", 150, "mago")
let heroi2 = new Heroi("Tristana", 35, "guerreiro")
let heroi3 = new Heroi("Jax", 40, "monge")
let heroi4 = new Heroi("Kalista", 28, "ninja")

heroi1.atacar()
heroi2.atacar()
heroi3.atacar()
heroi4.atacar()