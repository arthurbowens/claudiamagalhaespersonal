import { Component, signal } from '@angular/core';

// TODO: confirmar com a Cláudia. Formato: DDI + DDD + número, só dígitos (ex.: 5521999999999).
const WHATSAPP_NUMBER = '5521000000000';
const WHATSAPP_MESSAGE = 'Oi Cláudia! Vim pelo seu site e quero saber mais sobre o treino personalizado 💪🏻';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  protected readonly menuOpen = signal(false);
  protected toggleMenu() { this.menuOpen.update((v) => !v); }
  protected closeMenu() { this.menuOpen.set(false); }

  protected readonly instagram = 'https://www.instagram.com/claupersonal';

  protected readonly stats = [
    { value: '81 mil+', label: 'pessoas acompanham meu trabalho' },
    { value: '3', label: 'campeonatos na IFBB Pro League' },
    { value: '8 anos', label: 'de palco antes de virar profissional' },
  ];

  protected readonly pains = [
    'Já tentou treinar sozinha e parou na segunda semana',
    'Treina, mas não vê o corpo mudar',
    'Acha que "depois de certa idade" não dá mais',
    'Não sente o glúteo trabalhar nem sabe se o exercício está certo',
    'Começa motivada e perde a constância',
  ];

  protected readonly steps = [
    { title: 'Avaliação', text: 'Entendo sua rotina, seu histórico e seu objetivo.' },
    { title: 'Treino sob medida', text: 'Nada de planilha genérica. Cada exercício tem um motivo.' },
    { title: 'Execução e conexão', text: 'Você aprende a sentir o músculo certo trabalhar.' },
    { title: 'Ajustes constantes', text: 'Pequenos ajustes e estratégias definem o resultado.' },
    { title: 'Constância', text: 'Eu acompanho de perto para você não parar.' },
  ];

  protected readonly audience = [
    'Mulheres que querem um corpo forte, saudável e definido',
    'Quem acha que "já passou da idade"',
    'Quem já treina e estagnou',
    'Quem quer ganhar autonomia e independência física para a vida toda',
  ];

  protected readonly faq = [
    { q: 'Nunca treinei, posso começar?', a: 'Pode. O treino é montado a partir do seu nível atual.' },
    { q: 'Tenho mais de 40/50 anos. Ainda dá tempo?', a: 'Eu virei atleta profissional aos 50. Dá, sim.' },
    { q: 'Como funciona o online?', a: 'Você recebe o treino personalizado e tem acompanhamento e ajustes direto comigo.' },
    { q: 'Preciso de academia?', a: 'No presencial, sim. No online, o treino se adapta ao lugar onde você treina.' },
  ];
}
