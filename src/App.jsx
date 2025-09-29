import "./App.css";
import { CardEvento } from "./components/CardEvento";
import { Banner } from "./components/Banner";
import { FormEvents } from "./components/FormEvents";
import { Tema } from "./components/Tema";
import { useState } from "react";

// no react, componentes são FUNÇÕES.
// props é um objeto que guarda todas as propriedades passadas para o componente
// invés de usar props podemos usar desestruturação
// ex: function TituloFormulario({children}) { ... }
// children é uma propriedade especial que guarda o conteúdo entre as tags do componente
// ex: <TituloFormulario>Conteúdo</TituloFormulario>
// props.children ou {children} = "Conteúdo"

function App() {
  // array de temas para o select
  const temas = [
    { id: 1, nome: "front-end" }, // 0
    { id: 2, nome: "back-end" }, // 1
    { id: 3, nome: "devops" }, // 2
    { id: 4, nome: "inteligência artificial" }, // 3
    { id: 5, nome: "data science" }, // 4
    { id: 6, nome: "cloud" }, // 5
  ];

  const [eventos, setEventos] = useState([
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png",
      tema: temas[0],
      data: new Date(),
      titulo: "Mulheres no Front",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_2.png",
      tema: temas[1],
      data: new Date(),
      titulo: "Backend Conference",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_3.png",
      tema: temas[2],
      data: new Date(),
      titulo: "DevOps Days",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_4.png",
      tema: temas[3],
      data: new Date(),
      titulo: "IA Summit",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_5.png",
      tema: temas[4],
      data: new Date(),
      titulo: "Data Science Expo",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_6.png",
      tema: temas[5],
      data: new Date(),
      titulo: "cloud computing",
    },
  ]);

  function formSubmit(evento) {
    // eventos.push(evento);
    setEventos([...eventos, evento]);
  }

  return (
    <main>
      <header>
        <img src="/logo.png" alt="" />
      </header>
      <Banner />
      <FormEvents temas={temas} aoSubmeter={formSubmit} />
      <section className="container">
        {temas.map(function (tema) {
          if (eventos.some((evento) => evento.tema.id === tema.id) === false) {
            return null;
          }
          return (
            <section key={tema.id}>
              <Tema tema={tema} />
              <div className="eventos">
                {eventos
                  .filter(function (evento) {
                    return evento.tema.id === tema.id;
                  })
                  .map(function (evento, index) {
                    return <CardEvento evento={evento} key={index} />;
                  })}
              </div>
            </section>
          );
        })}
      </section>

      {/*      <section>
        <Tema tema={temas[1]} />
      </section>
      <section>
        <Tema tema={temas[2]} />
      </section>
      <section>
        <Tema tema={temas[3]} />
      </section>
      <section>
        <Tema tema={temas[4]} />
      </section>
      <section>
        <Tema tema={temas[5]} />
      </section> */}
    </main>
  );
}
export default App;
