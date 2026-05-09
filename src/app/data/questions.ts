import { Question } from '../components/QuestionScreen';

export const questions: Question[] = [
  {
    id: 1,
    level: 1,
    category: 'Variables',
    question: '¿Qué palabra clave se usa en JavaScript para declarar una variable que NO puede cambiar su valor?',
    options: [
      'var',
      'let',
      'const',
      'fixed'
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    level: 2,
    category: 'Variables',
    question: '¿Cuál es el resultado de: let x = "5" + 3?',
    options: [
      '8',
      '"53"',
      'Error',
      '15'
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    level: 3,
    category: 'Condicionales',
    question: '¿Qué símbolo se usa para comparar si dos valores son iguales en JavaScript (comparación estricta)?',
    options: [
      '=',
      '==',
      '===',
      '!='
    ],
    correctAnswer: 2
  },
  {
    id: 4,
    level: 4,
    category: 'Condicionales',
    question: '¿Cuál es el resultado de: if (0) { console.log("A") } else { console.log("B") }?',
    options: [
      'Imprime "A"',
      'Imprime "B"',
      'Error',
      'No imprime nada'
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    level: 5,
    category: 'Ciclos',
    question: '¿Cuántas veces se ejecutará este ciclo? for (let i = 0; i < 5; i++) { }',
    options: [
      '4 veces',
      '5 veces',
      '6 veces',
      'Infinitas veces'
    ],
    correctAnswer: 1
  },
  {
    id: 6,
    level: 6,
    category: 'Ciclos',
    question: '¿Qué palabra clave se usa para salir de un ciclo antes de que termine?',
    options: [
      'exit',
      'stop',
      'break',
      'return'
    ],
    correctAnswer: 2
  },
  {
    id: 7,
    level: 7,
    category: 'Funciones',
    question: '¿Qué palabra clave se usa para devolver un valor desde una función?',
    options: [
      'give',
      'return',
      'send',
      'output'
    ],
    correctAnswer: 1
  },
  {
    id: 8,
    level: 8,
    category: 'Funciones',
    question: '¿Cuál es la sintaxis correcta para declarar una función en JavaScript?',
    options: [
      'function = myFunction() { }',
      'def myFunction() { }',
      'function myFunction() { }',
      'func myFunction() { }'
    ],
    correctAnswer: 2
  },
  {
    id: 9,
    level: 9,
    category: 'Arrays',
    question: '¿Cómo se accede al primer elemento de un array llamado "frutas"?',
    options: [
      'frutas[1]',
      'frutas[0]',
      'frutas.first()',
      'frutas(0)'
    ],
    correctAnswer: 1
  },
  {
    id: 10,
    level: 10,
    category: 'Operadores',
    question: '¿Qué operador lógico representa "Y" (AND) en JavaScript?',
    options: [
      '&',
      '&&',
      'AND',
      '||'
    ],
    correctAnswer: 1
  }
];
