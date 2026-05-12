import Button from "./components/button/Button";
import Card from "./components/card/Card";
import "./App.css";


function App(){
  let nome = "Izadora";
  let email = "Izadora@gmail.com";

  let alunos = ["Eloa","Iris","Livia","Izadora"]

  let contatos = [
    {nome: "izadora", idade: 18},
    {nome: "iris", idade: 10},
    {nome: "livia", idade: 12},
    {nome: "Eloa", idade: 13},

  ]

  return(
    <div>
      <h1 style={{backgroundColor: 'blue', padding: '20px', color:'beige', fontWeight: 'bold'}}>Meu primeiro programa usando react</h1>
      <h2 style={{fontSize: '30px', color: 'red'}}>Hello word!</h2>
      <p>Usuário Logado: {nome}- Email: {email}</p>
      <h3>Lista de Alunos</h3>
      <div>
      {alunos.map((aluno) => ( <p>{aluno}</p>))}
      </div>
      <h3>Lista de contatos</h3>
      <div>
        {contatos.map((contato) => (
          <div>
            <p>nome: {contato.nome} - idade: {contato.idade}</p>
          </div>
        ))}
      </div>
    <Button titulo = "Entrar" mensagem="Entrando no aplicativo"/>
      <Button titulo = "Sair" mensagem="Saindo no aplicativo" />
      <Button titulo = "Limpar" mensagem="Limpando os campos" />
      <div className="cards">
        <Card titulo= "Titulo1" descricao="Descrição 1" />
        <Card titulo= "Titulo2" descricao="Descrição 2" />
        <Card titulo= "Titulo3" descricao="Descrição 3" />
      </div>
    </div>
  )
}

export default App