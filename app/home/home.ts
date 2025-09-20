import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Noticia {
  titulo: string;
  autor: string;
  dataPublicacao: string;
  conteudo: string;
  numeroCurtidas: number;
  comentarios: string[];
}

const noticias: Noticia[] = [
{
  titulo: "Avanços na tecnologia de IA",
    autor: "Maria Silva",
    dataPublicacao: "19/09/2025",
    conteudo: `A inteligência artificial está revolucionando diversas áreas, desde a medicina até o transporte.
    Nos últimos anos, os avanços em aprendizado de máquina e redes neurais profundas permitiram o desenvolvimento
    de sistemas capazes de realizar tarefas complexas com uma eficiência impressionante. Empresas estão investindo
    pesado em pesquisa para aprimorar algoritmos que podem auxiliar na tomada de decisões, automação e até mesmo
    na criação artística. Especialistas afirmam que esses avanços têm o potencial de transformar radicalmente
    o mercado de trabalho e a maneira como interagimos com a tecnologia no nosso dia a dia.`,
    numeroCurtidas: 0,
    comentarios: []
},

{
  titulo: "Economia global em crescimento",
    autor: "João Pereira",
    dataPublicacao: "18/09/2025",
    conteudo: `Após um período de instabilidade, os indicadores econômicos globais mostram sinais claros de recuperação.
    Diversos setores como indústria, comércio e serviços têm registrado crescimento constante, impulsionando a
    criação de empregos e a confiança dos investidores. Governos ao redor do mundo estão adotando políticas fiscais
    e monetárias para sustentar essa expansão, buscando equilibrar o crescimento com a estabilidade inflacionária.
    Especialistas alertam, contudo, para possíveis desafios futuros, como a necessidade de inovação e adaptação às
    mudanças climáticas que podem impactar a economia global.`,
    numeroCurtidas: 0,
    comentarios: []
},

{
  titulo: "Novas descobertas no espaço",
    autor: "Ana Costa",
    dataPublicacao: "17/09/2025",
    conteudo: `Astrônomos anunciaram a descoberta de um novo exoplaneta localizado na "zona habitável" de sua estrela,
    o que aumenta as chances de existência de vida fora do nosso sistema solar. Utilizando telescópios avançados,
    a equipe conseguiu analisar a composição atmosférica do planeta, identificando elementos que podem ser indicadores
    de condições favoráveis à vida. Essa descoberta abre caminho para futuras pesquisas e missões espaciais que
    poderão confirmar a presença de água líquida e outros elementos essenciais para organismos vivos.`,
    numeroCurtidas: 0,
    comentarios: []
}
];

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})

export class Home {
  noticias: Noticia[] = noticias;

  contador: number = 0;
  incrementar() {this.contador++;}

  lista: string[] = [];
  adicionarComent(event: any) {
    this.lista.push(event.target.value);
    event.target.value = '';
  }
}



