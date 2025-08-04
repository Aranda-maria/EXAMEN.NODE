import PromptSync from "prompt-sync";
const prompt = PromptSync()

const searchApi = async (name)=>{
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
    if(response.status==404){
        return false
    }
    const data = await response.json()
    return data
}

const main = async ()=>{
    while(true){
        const name = prompt("Ingrese el nombre del pokemon (ej. pikachu): ");
        const data = await searchApi(name);

        if(!data){
            console.log("Hubo un error en la busqueda.")
        }else{
            const type = data.types
    
            console.log(`Nombre: ${data.name}`)
            console.log(`Altura: ${data.height}`)
            type.map((e,i)=>{
                console.log(`Tipo [${i}]: ${e.type.name}`)
            })
        }


        console.log("====================================================")
        const flag = prompt("Desea salir? (y/n): ")
        if(flag==='y' || flag==='Y'){
            break
        }
        console.log("====================================================")
    }
}

main()