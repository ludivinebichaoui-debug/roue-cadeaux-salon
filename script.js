function spin() {
  let rand = Math.random() * 100;
  let result = "";

  if (rand < 50) {
    result = "Pas cette fois";
  } else if (rand < 70) {
    result = "🎁 Masque profond personnalisé offert";
  } else if (rand < 83) {
    result = "💇 -10 % sur votre prochaine prestation (valable 2 mois)";
  } else if (rand < 93) {
    result = "🧴 Shampooing adapté offert";
  } else {
    result = "✨ Shampooing Aveda offert";
  }

  document.getElementById("result").innerText = result;
}
