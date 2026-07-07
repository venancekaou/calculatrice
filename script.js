/**
 * @Auteur : Venance Kaou
 * @Projet : Calculatrice
 * @Date : Avril 2026
 */

/**
 * Affiche les messages d'erreurs
 *
 * @param {string} error - Le message d'erreur à afficher
 * @returns {void}
 */
function afficherErreur(error) {
  let errorMsg = document.getElementById("error-msg");
  errorMsg.innerText = error;
}

/**
 * Faire le calcul des nombres en tenant compte de l'opérateur fourni
 *
 * @param {number} num1 - Le premier nombre
 * @param {number} num2 - Le deuxième nombre
 * @param {string} operator - L'opérateur de calcul(+, -, *, /)
 * @returns {number} Résulatat des calculs
 */
function calculeResult(num1, num2, operator) {
  //Convertire les valeur en nombre
  num1 = Number(num1); // Ou num1 = +num1
  num2 = Number(num2); // Ou num2 = +num2
  let result = 0;
  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "x":
      result = num1 * num2;
      break;
    case "÷":
      try {
        if (num2 === 0) {
          result = "∞";
          throw new Error("Division par zéro impossible");
        } else {
          result = Number((num1 / num2).toFixed(4));
        }
        break;
      } catch (error) {
        afficherErreur(error.message);
      }
    default:
      break;
  }

  return result;
}

/**
 * Affiche l'expression des opérations
 *
 * @param {number} num1 - Premier nombre
 * @param {number} num2 - Deuxième nombre
 * @param {string} operator - Opérateur de calcul
 * @returns {void}
 */
function afficherExpression(num1, num2, operator) {
  let expression = document.getElementById("expression");
  switch (operator) {
    case "+":
      expression.innerText = `${num1} + ${num2}`;
      break;
    case "-":
      expression.innerText = `${num1} - ${num2}`;
      break;
    case "x":
      expression.innerText = `${num1} x ${num2}`;
      break;
    case "÷":
      if (num2 !== 0) {
        expression.innerText = `${num1} ÷ ${num2}`;
      } else {
        expression.innerText = "";
      }
      break;
    default:
      break;
  }
}

/**
 * Affiche le résultat des opérations
 *
 * @param {number} resultOperation
 * @returns {void}
 */
function afficherResult(resultOperation) {
  let result = document.getElementById("result");
  result.innerText = resultOperation;
}

/**
 * Déclenche le calcul des différentes résultats au click
 * Affiche les expressions et le résulat des opérations
 *
 * @returns {void}
 */
function faireOperation() {
  let button = document.querySelectorAll(".btn-op");
  let input1 = document.getElementById("num1");
  let input2 = document.getElementById("num2");
  let result = 0;

  button.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      try {
        const num1 = document.getElementById("num1").value;
        const num2 = document.getElementById("num2").value;
        let signe = e.target.dataset.op;
        afficherErreur("");
        if (num1 === "" || num2 === "") {
          throw new Error(`Veuillez saisir les deux valeurs à calculer`);
        } else {
          button.forEach((b) => {
            b.classList.remove("active");
          });
          e.target.classList.add("active");
          result = calculeResult(num1, num2, signe);
          afficherExpression(num1, num2, signe);
          afficherResult(result);
        }
      } catch (error) {
        afficherErreur(error.message);
      }
    });
  });

  input1.addEventListener("input", (e) => {
    button.forEach((b) => {
      b.classList.remove("active");
    });
  });

  input2.addEventListener("input", (e) => {
    button.forEach((b) => {
      b.classList.remove("active");
    });
  });
}

/**
 * La fonction principale de l'application
 *
 * @returns {void}
 */
function main() {
  let num1 = document.getElementById("num1");
  let num2 = document.getElementById("num2");
  let result = document.getElementById("result");
  let expression = document.getElementById("expression");
  let button = document.querySelectorAll(".btn-op");
  let btnReset = document.getElementById("btn-reset");

  //Appel à la fonction qui fait des opérations
  faireOperation();

  //Réinitialisation de la calculatrice
  btnReset.addEventListener("click", (e) => {
    num1.value = "";
    num2.value = "";
    result.innerText = 0;
    expression.innerText = "";
    button.forEach((b) => {
      b.classList.remove("active");
    });
  });
}

//Appel à la fonction principale de l'application
main();
