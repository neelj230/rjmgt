export function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export function formatPhone(phone: string) {
  return phone; // already formatted
}
