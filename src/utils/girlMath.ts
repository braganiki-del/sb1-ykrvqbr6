export const girlMathMessages = {
  smallExpense: [
    "Só um cafezinho! ☕",
    "Isso é quase de graça! 💫",
    "Menos que um delivery! 🛵",
    "Vale o investimento! ✨",
    "É só um lanchinho! 🥪",
    "Praticamente não gastei nada! 🤏"
  ],
  mediumExpense: [
    "Dividindo por 30 dias, é só R$ {daily} por dia! 📅",
    "Se usar 10x, fica R$ {perUse} por uso! 🔢",
    "É um investimento em você! 💕",
    "Vai durar muito tempo! ⏰",
    "É para sua saúde mental! 🧘‍♀️",
    "Você trabalhou duro por isso! 💪"
  ],
  largeExpense: [
    "É um investimento no seu futuro! 🌟",
    "Você merece isso! 👑",
    "Vai trazer muito valor! 💎",
    "É para sua qualidade de vida! 🌸",
    "Think of it as self-care! 🛁",
    "Você vai usar muito! 🔄"
  ],
  income: [
    "Dinheiro chegando! 💰",
    "Você arrasou! 🌟",
    "Boss babe energy! 👑",
    "Merecido! ✨"
  ]
};

export function getGirlMathMessage(amount: number, type: 'income' | 'expense' = 'expense'): string {
  if (type === 'income') {
    const messages = girlMathMessages.income;
    return messages[Math.floor(Math.random() * messages.length)];
  }

  if (amount <= 30) {
    const messages = girlMathMessages.smallExpense;
    return messages[Math.floor(Math.random() * messages.length)];
  } else if (amount <= 150) {
    const messages = girlMathMessages.mediumExpense;
    const template = messages[Math.floor(Math.random() * messages.length)];
    const daily = (amount / 30).toFixed(2);
    const perUse = (amount / 10).toFixed(2);
    return template.replace('{daily}', daily).replace('{perUse}', perUse);
  } else {
    const messages = girlMathMessages.largeExpense;
    return messages[Math.floor(Math.random() * messages.length)];
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(amount);
}

export function getMotivationalMessage(balance: number): string {
  if (balance > 500) {
    return "Você está arrasando! Continue assim! 👑";
  } else if (balance > 0) {
    return "Sobrou dinheiro! Você é uma poupadora! ✨";
  } else if (balance > -200) {
    return "Tá tranquilo! Mês que vem você se recupera! 💪";
  } else {
    return "Vamos reorganizar as finanças juntas! 💕";
  }
}