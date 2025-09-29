import { CampoDeEntrada } from "../CampoDeEntrada";
import { CampoDeFormulario } from "../CampoDeFormulario";
import { TituloFormulario } from "../TituloFormulario";
import { Label } from "../Label";
import "./form-events.css";
import { ListaSuspensa } from "../ListaSuspensa";
import { Botao } from "../Botton";

export function FormEvents({ temas, aoSubmeter }) {
  
  function formSubmit(formData) {
    const evento = {
      capa: formData.get('capa'),
      tema: temas.find(function (item) {
        return item.id === parseInt(formData.get('tema'));
      }),
      data: new Date(formData.get('dataEvento')),
      titulo: formData.get('nomeEvento'),
    };
    aoSubmeter(evento);
    console.log(evento, aoSubmeter);
  }

  return (
    <form className="form-events" action={formSubmit}>
      <TituloFormulario>Preencha para criar um evento :</TituloFormulario>
      <div className="campos">
        <CampoDeFormulario>
          <Label htmlFor="nomeEvento">Nome do evento:</Label>
          <CampoDeEntrada 
            type="text" 
            id="nomeEvento" 
            name="nomeEvento" 
            placeholder="Summer dev hits" 
          />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="capa">Qual endereço da imagem da capa ?</Label>
          <CampoDeEntrada 
            type="text" 
            id="capa" 
            name="capa" 
            placeholder="https://..." 
          />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="dataEvento">Data do evento:</Label>
          <CampoDeEntrada 
            type="date" 
            id="dataEvento" 
            name="dataEvento" 
          />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="tema">Tema do evento:</Label>
          <ListaSuspensa name="tema" id="tema" itens={temas} />
        </CampoDeFormulario>
      </div>
      <div className="acoes">
        <Botao type="submit" className="botao">Criar evento</Botao>
      </div>
    </form>
  );
}