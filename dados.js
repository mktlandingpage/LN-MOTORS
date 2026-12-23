/* Edite só este arquivo para atualizar o site.
   Enquanto um dado estiver null, o site mostra "a confirmar" ou "sob consulta". */
const LOJA = {
  instagram: 'ln_motors_itauna',
  facebook: null,   // ex.: 'https://www.facebook.com/pagina'
  telefone: '(37) 99987-1358',
  whatsapp: '5537999871358',   // só números, com 55 e DDD
  endereco: 'Rua Noé de Anunciação Prado, 132, Itaúna, MG, 35681-296',
  horario: null     // ex.: 'Segunda a sexta, 8h às 18h'
};

/* farol: posição do farol na foto do hero, em % */
const VEICULOS = [
  { id: 'nivus',    marca: 'Volkswagen', modelo: 'Nivus',    tipo: 'SUV cupê', cor: 'Branco', ano: null, km: null, motor: null, preco: null, farol: [72.6, 59.3] },
  { id: 'compass',  marca: 'Jeep',       modelo: 'Compass',  tipo: 'SUV',      cor: 'Cinza', ano: null, km: null, motor: null, preco: null, farol: [65.7, 54.9] },
  { id: 'corolla',  marca: 'Toyota',     modelo: 'Corolla',  tipo: 'Sedã',     cor: 'Cinza', ano: null, km: null, motor: null, preco: null, farol: [64.1, 60.7] },
  { id: 'fastback', marca: 'Fiat',       modelo: 'Fastback', tipo: 'SUV cupê', cor: 'Preto', ano: null, km: null, motor: null, preco: null, farol: [74, 56.3] }
];

/* Marcas exibidas na faixa clara */
const MARCAS = ['Volkswagen', 'Toyota', 'Jeep', 'Fiat', 'BMW', 'Audi', 'Porsche', 'Volvo'];
