function hasAny(text, terms) {
  return terms.some((term) => new RegExp(`\\b${term}\\b`, 'i').test(text));
}

export async function sendChatMessage(message) {
  const text = message.toLowerCase().trim();

  if (hasAny(text, ['hi', 'hello', 'hey', 'good morning', 'good afternoon'])) {
    return "Hello! I can help with our insurance plans, adding a policy, claims, login, and finding your policy details. What would you like to know?";
  }

  if (hasAny(text, ['life', 'health', 'car', 'vehicle', 'bike', 'home', 'travel', 'property'])) {
    return 'We offer Life, Health, Car, Bike, Home, and Travel insurance. Visit the Services page to explore the plans. Sign in and choose Add Policy to apply.';
  }

  if (hasAny(text, ['plan', 'plans', 'insurance', 'services', 'offer'])) {
    return 'We offer Life, Health, Car, Bike, Home, and Travel insurance. Visit the Services page to compare the plans and choose Add Policy to apply.';
  }

  if (hasAny(text, ['claim', 'claims', 'file'])) {
    return 'To file a claim, sign in, open Claims, and complete the form with the incident details. You need a policy linked to your account to submit a claim.';
  }

  if (hasAny(text, ['add', 'buy', 'apply', 'purchase', 'get']) && hasAny(text, ['policy', 'insurance', 'plan'])) {
    return 'Open Services, select Add Policy on the plan you want, and sign in when prompted. After signing in, follow the form to submit your policy request.';
  }

  if (hasAny(text, ['track', 'lookup', 'status', 'number'])) {
    return 'Use Track Policy in the navigation and enter your policy number to look up its details.';
  }

  if (hasAny(text, ['login', 'log in', 'sign in', 'register', 'account', 'password'])) {
    return 'Use Login in the navigation to sign in. If you are new, choose Create an account on the login form.';
  }

  if (hasAny(text, ['premium', 'price', 'cost', 'coverage', 'cover'])) {
    return 'Premiums and coverage depend on the selected plan and policy details. Visit Services to explore available plans, or contact our support team for help with a quote.';
  }

  if (hasAny(text, ['cancel', 'cancellation', 'renew', 'renewal'])) {
    return 'Cancellation and renewal depend on the terms of your policy. Check your policy documents or contact support for guidance on your specific policy.';
  }

  if (hasAny(text, ['contact', 'support', 'help', 'phone', 'email'])) {
    return 'Visit the Contact page to find our support details and send us a message.';
  }

  if (hasAny(text, ['privacy', 'data', 'safe', 'security'])) {
    return 'Please review the Privacy page for information about how account data is handled. Never share your password in chat.';
  }

  if (hasAny(text, ['policy', 'policies', 'my plan', 'my insurance'])) {
    return 'Sign in to your account and open My Policies to view policies linked to you. You can also use Track Policy if you have a policy number.';
  }

  return 'I can help with insurance plans, adding a policy, claims, login, and policy lookups. Try asking about one of those, or visit the FAQ and Contact pages for more help.';
}
