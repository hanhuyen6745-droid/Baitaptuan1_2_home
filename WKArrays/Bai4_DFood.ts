interface Dog {
  weight: number;
  curFood: number;
  owners: string[];
  recommendedFood?: number;
}

const dogs: Dog[] = [
  { weight: 22, curFood: 250, owners: ["Alice", "Bob"] },
  { weight: 8, curFood: 200, owners: ["Matilda"] },
  { weight: 13, curFood: 275, owners: ["Sarah", "John"] },
  { weight: 32, curFood: 340, owners: ["Michael"] },
];

dogs.forEach(
  (dog) => (dog.recommendedFood = Math.trunc(dog.weight ** 0.75 * 28))
);

const sarahDog = dogs.find((dog) => dog.owners.includes("Sarah"));
if (sarahDog) {
  const isEatingTooMuch: boolean = sarahDog.curFood > sarahDog.recommendedFood;
  console.log(
    `Sarah's dog is eating too ${isEatingTooMuch ? "much" : "little"}.`
  );
}

const ownersEatTooMuch: string[] = [];
const ownersEatTooLittle: string[] = [];
dogs.forEach((dog) => {
  const isTooMuch: boolean = dog.curFood > dog.recommendedFood;
  (isTooMuch ? ownersEatTooMuch : ownersEatTooLittle).push(...dog.owners);
});
console.log(`${ownersEatTooMuch.join(" and ")}'s dogs eat too much!`);
console.log(`${ownersEatTooLittle.join(" and ")}'s dogs eat too little!`);

const eatingOkay: boolean = dogs.some(
  (dog) => dog.curFood === dog.recommendedFood
);
console.log("Any dog eating exactly recommended amount:", eatingOkay);

const eatingGood: boolean = dogs.some(
  (dog) =>
    dog.curFood > dog.recommendedFood * 0.9 &&
    dog.curFood < dog.recommendedFood * 1.1
);
console.log("Any dog eating an okay amount:", eatingGood);

const dogsEatingOkay: Dog[] = dogs.filter(
  (dog) =>
    dog.curFood > dog.recommendedFood * 0.9 &&
    dog.curFood < dog.recommendedFood * 1.1
);
console.log("Dogs eating okay:", dogsEatingOkay);

const dogsCopy: Dog[] = dogs.map((dog) => ({ ...dog }));
dogsCopy.sort((a, b) => (a.recommendedFood || 0) - (b.recommendedFood || 0));
console.log("Sorted by recommended food:", dogsCopy);
