import "./Button.css"

function Button({titulo, mensagem}){
    function btnClicar(mensagem){
        alert(mensagem)
    }
    return(
        <button 
            className="botao"
            // onClick={()=> {console.log('Cliquie no botão')}}
            onClick={() => btnClicar(mensagem)}
        >
            {titulo}
        </button>

    )
}

export default Button