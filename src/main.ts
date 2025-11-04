import { addition } from './index';

// Point d'entrée principal de l'application
const main = () => {
  console.log('=== Npm start ===');

  const resultAddition = addition(5, 3);
  console.log(`Addition: 5 + 3 = ${resultAddition}`);
};

main();
